"""Synthetic SQLite publication probe; not a clinical or production adapter."""
import argparse
import json
import os
import sqlite3
import subprocess
import sys
import tempfile
from pathlib import Path


SCHEMA = """
CREATE TABLE head (singleton INTEGER PRIMARY KEY CHECK(singleton=1),
    design TEXT NOT NULL, epoch INTEGER NOT NULL, revision INTEGER NOT NULL,
    lower_bound INTEGER NOT NULL, upper_bound INTEGER NOT NULL);
CREATE TABLE proofs (design TEXT NOT NULL, revision INTEGER NOT NULL,
    body TEXT NOT NULL, PRIMARY KEY(design, revision));
INSERT INTO head VALUES (1,'synthetic-v1',1,0,0,10);
INSERT INTO proofs VALUES ('synthetic-v1',0,'[0,10]');
"""


def connect(path):
    db = sqlite3.connect(path, timeout=5, isolation_level=None)
    db.execute('PRAGMA synchronous=FULL')
    return db


def setup(path, journal):
    with connect(path) as db:
        actual = db.execute('PRAGMA journal_mode=' + journal).fetchone()[0]
        if actual.lower() != journal.lower():
            raise AssertionError('journal mode mismatch')
        db.executescript(SCHEMA)


def read(path):
    db = connect(path)
    try:
        row = db.execute('''SELECT h.design,h.epoch,h.revision,h.lower_bound,
            h.upper_bound,p.body FROM head h LEFT JOIN proofs p
            ON h.design=p.design AND h.revision=p.revision
            WHERE h.singleton=1''').fetchone()
        if not row or row[5] is None or json.loads(row[5]) != [row[3], row[4]]:
            raise AssertionError('inconsistent committed body and pointer')
        return row[:5]
    finally:
        db.close()


def publish(path, ticket_epoch, ticket_revision, point):
    db = connect(path)
    try:
        db.execute('BEGIN IMMEDIATE')
        if point == 'after-begin':
            os._exit(73)
        design, epoch, revision, low, high = db.execute(
            'SELECT design,epoch,revision,lower_bound,upper_bound FROM head').fetchone()
        if (design, epoch, revision) != ('synthetic-v1', ticket_epoch, ticket_revision):
            db.execute('ROLLBACK')
            return False
        new_low, new_high = low + 1, high - 1
        if new_low > new_high:
            db.execute('ROLLBACK')
            return False
        db.execute('INSERT INTO proofs VALUES (?,?,?)',
                   (design, revision+1, json.dumps([new_low,new_high])))
        if point == 'after-body':
            os._exit(73)
        n = db.execute('''UPDATE head SET revision=?,lower_bound=?,upper_bound=?
            WHERE singleton=1 AND design=? AND epoch=? AND revision=?''',
            (revision+1,new_low,new_high,design,epoch,revision)).rowcount
        if n != 1:
            raise AssertionError('CAS failed inside write transaction')
        if point == 'after-pointer':
            os._exit(73)
        db.execute('COMMIT')
        if point == 'after-commit':
            os._exit(73)
        return True
    finally:
        db.close()


def run(repeats):
    counts = dict(crash_checks=0, stale_checks=0, duplicate_checks=0,
                  reader_checks=0, integrity_checks=0)
    for journal in ('DELETE','WAL'):
        for _ in range(repeats):
            for point in ('after-begin','after-body','after-pointer','after-commit'):
                with tempfile.TemporaryDirectory() as td:
                    path = str(Path(td)/'probe.db')
                    setup(path,journal)
                    child = subprocess.run([sys.executable,__file__,'--child',path,point],
                                           check=False, capture_output=True)
                    if child.returncode != 73:
                        raise AssertionError((point,child.returncode,child.stderr))
                    expected = 1 if point == 'after-commit' else 0
                    assert read(path) == ('synthetic-v1',1,expected,expected,10-expected)
                    with connect(path) as db:
                        assert db.execute('PRAGMA integrity_check').fetchone()[0] == 'ok'
                        assert db.execute('SELECT COUNT(*) FROM proofs').fetchone()[0] == expected+1
                    counts['crash_checks'] += 1
                    counts['integrity_checks'] += 1
            with tempfile.TemporaryDirectory() as td:
                path = str(Path(td)/'probe.db')
                setup(path,journal)
                with connect(path) as db:
                    db.execute('UPDATE head SET epoch=2')
                assert not publish(path,1,0,'none')
                assert read(path) == ('synthetic-v1',2,0,0,10)
                counts['stale_checks'] += 1
                assert publish(path,2,0,'none')
                assert not publish(path,2,0,'none')
                assert read(path) == ('synthetic-v1',2,1,1,9)
                counts['duplicate_checks'] += 1
                if journal == 'WAL':
                    reader = connect(path)
                    try:
                        reader.execute('BEGIN')
                        assert reader.execute('SELECT revision FROM head').fetchone()[0] == 1
                        assert publish(path,2,1,'none')
                        assert reader.execute('SELECT revision FROM head').fetchone()[0] == 1
                        reader.execute('COMMIT')
                        assert read(path) == ('synthetic-v1',2,2,2,8)
                        counts['reader_checks'] += 1
                    finally:
                        reader.close()
    return {'sqlite_version':sqlite3.sqlite_version,'python_version':sys.version.split()[0],
            'repeats_per_journal':repeats, **counts}


def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('--child',nargs=2)
    parser.add_argument('--repeats',type=int,default=10)
    args=parser.parse_args()
    if args.child:
        publish(args.child[0],1,0,args.child[1])
        raise AssertionError('child did not exit at injected point')
    if args.repeats < 1:
        parser.error('positive repeats required')
    print(json.dumps(run(args.repeats),indent=2))


if __name__ == '__main__':
    main()
