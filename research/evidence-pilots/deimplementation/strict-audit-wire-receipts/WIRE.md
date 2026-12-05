# Restricted canonical proof wire, version 2

RFC 8259 describes JSON interoperability and the importance of unique object member names; RFC 8785 describes deterministic serialization, with unique names required for its input profile.[^hc-e620][^hc-e621] This prototype uses a much narrower profile for synthetic proof exchange. It deliberately does not implement full Unicode, general JSON numbers, JCS or arbitrary application objects. The previous insertion-order proof format remains version 1; version 2 is a separate schema and does not silently reinterpret version 1 certificates.

## Accepted representation

The input is a JavaScript string consisting only of printable ASCII code units, length one through 2,000,000. Printable ASCII gives one UTF-8 byte per accepted code unit, but this function does not implement raw-byte transport or UTF-8 decoding. A transport adapter must validate its raw bytes before conversion. Values are nonnegative safe integers (excluding negative zero), booleans, nonempty printable ASCII strings, arrays, and objects. Null, floating-point forms, exponent spellings, empty strings, invalid escapes, Unicode characters, and whitespace outside strings are rejected. Object property names are printable ASCII of at most 128 characters and are sorted lexicographically. Array order is preserved. Strings are escaped by the ECMAScript JSON serializer. There are no optional fields in the proof, request, design or group schemas; unexpected fields are rejected.

A lexical pass bounds structural nesting before JSON.parse. It tracks quoted strings and escaped characters so brackets inside strings do not contribute to nesting. Parse the bounded text, serialize the resulting value under the restricted profile, and require byte-for-byte equality with the original. Duplicate member names cannot survive as identical canonical bytes after parsing; even escaped duplicate names are excluded by exact equality. This approach rejects rather than normalizes alternative spellings and field order. The canonical string is used as the model's equality token. No hash, signature, authenticity or authorization is implied. The encoder is intended for parsed JSON values and internally constructed ordinary objects, not arbitrary objects with getters or cycles.

## Design

Exactly schema=2, scope, reference, groups, weights, cap, a, mix and mode. Scope/reference are ASCII identifiers at most 128 characters. Group count 1–8, N 0–24, n 0–N, x 0–n, r 0–n, nonnegative integer weights 0–100, shared cap 0–16 and no greater than sum of local radii. Risk denominator a 2–10,000. Mixture uniform or low; coverage predictable or all-prefix. Group objects contain exactly N,n,x,r. A changed order of groups or weights changes the design. This schema does not attest that the roster or reference version corresponds to real evidence.

## Certificate

Exactly schema=2, design (the full canonical design string), revision, cut, witness, lower, upper and exact. Revision 0–1,000,000,000. Score bounds are integers between zero and the logical maximum sum w_i N_i. Cut is a nonempty array of at most 10,000 paths; paths contain option indices in ascending group order. Witness is one complete retained path. Exact is a boolean and must equal lower==upper. The mathematical checker reconstructs these values; the declared fields are not trusted.

## Publication request

Exactly schema=2, id, design, epoch, revision and proof. The id is an ASCII operation identifier at most 128 characters. Epoch is positive, expected revision nonnegative, and proof revision exactly one greater than expected revision. The design string must equal the independently trusted design. The full canonical request identifies the idempotent operation, not merely its proposed upper bound. An id reused with different canonical content is a conflict.

## Migration and validation

Do not convert v1 by replacing a schema number. Rebuild the design identity and recompute or independently validate every proof under the new contract. Test byte-level UTF-8, raw transport, interoperability and malformed-input handling in a separate implementation before deployment. No secure transport is implemented.

## References

[^hc-e620]: Bray T (ed). The JavaScript Object Notation (JSON) Data Interchange Format. RFC 8259, December 2017. https://www.rfc-editor.org/rfc/rfc8259. [E620](../../../../evidence/SOURCES.md#e620).

[^hc-e621]: Rundgren A, Jordan B, Erdtman S. JSON Canonicalization Scheme (JCS). RFC 8785, June 2020. https://www.rfc-editor.org/rfc/rfc8785. [E621](../../../../evidence/SOURCES.md#e621).
