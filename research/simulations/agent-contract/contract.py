"""Purely synthetic administrative-marker workflow; no clinical integration."""
from dataclasses import dataclass
from enum import Enum


class State(Enum):
    PROPOSED="proposed"
    AUTHORIZED="authorized"
    DISPATCHED="dispatched"
    ACKNOWLEDGED="acknowledged"
    COMPLETED="completed"
    UNCERTAIN="uncertain"
    REJECTED="rejected"


@dataclass(frozen=True)
class Request:
    request_id: str
    record_id: str
    version: int
    operation: str
    marker: str


@dataclass(frozen=True)
class Grant:
    request: Request
    permitted: bool


@dataclass(frozen=True)
class Receipt:
    request: Request
    resulting_version: int


class Store:
    def __init__(self):
        self.records={}
        self.receipts={}

    def add(self,record_id):
        if record_id in self.records:
            raise ValueError("Record exists")
        self.records[record_id]=(0,())

    def read(self,record_id):
        return self.records[record_id]

    def apply(self,request,grant):
        if not grant.permitted or grant.request != request or request.operation!="attach_marker":
            raise PermissionError("Not permitted")
        if request.request_id in self.receipts:
            receipt=self.receipts[request.request_id]
            if receipt.request != request:
                raise ValueError("Request identity conflict")
            return receipt
        version,markers=self.read(request.record_id)
        if version != request.version:
            raise ValueError("Stale context")
        self.records[request.record_id]=(version+1,markers+(request.marker,))
        receipt=Receipt(request,version+1)
        self.receipts[request.request_id]=receipt
        return receipt


class Workflow:
    def __init__(self,request):
        self.request=request
        self.state=State.PROPOSED
        self.grant=None
        self.receipt=None

    def authorize(self,grant):
        if self.state is not State.PROPOSED:
            raise ValueError("Invalid transition")
        if not grant.permitted or grant.request!=self.request:
            self.state=State.REJECTED
            return
        self.grant=grant
        self.state=State.AUTHORIZED

    def dispatch(self,store,lose_reply=False):
        if self.state is not State.AUTHORIZED:
            raise ValueError("Dispatch requires authorization")
        self.state=State.DISPATCHED
        try:
            receipt=store.apply(self.request,self.grant)
        except (ValueError, KeyError, PermissionError):
            self.state=State.UNCERTAIN
            raise
        if lose_reply:
            self.state=State.UNCERTAIN
            return
        self.receipt=receipt
        self.state=State.ACKNOWLEDGED

    def reconcile(self,store):
        if self.state is not State.UNCERTAIN:
            raise ValueError("Reconciliation requires uncertain state")
        receipt=store.receipts.get(self.request.request_id)
        if receipt is None or receipt.request!=self.request:
            return False
        self.receipt=receipt
        self.state=State.ACKNOWLEDGED
        return True

    def verify(self,store):
        if self.state is not State.ACKNOWLEDGED:
            raise ValueError("Completion requires acknowledgment")
        authoritative=store.receipts.get(self.request.request_id)
        version,markers=store.read(self.request.record_id)
        if (authoritative is None or self.receipt!=authoritative
                or authoritative.request!=self.request
                or version!=authoritative.resulting_version
                or self.request.marker not in markers):
            self.state=State.UNCERTAIN
            return False
        self.state=State.COMPLETED
        return True
