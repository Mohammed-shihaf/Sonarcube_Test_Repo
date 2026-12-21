"""Full fail evidence: secrets, SAST, PII, perf anti-patterns, dead code, naming, race risk."""

import csv
import glob
import json
import os
import random
import tempfile
import threading

FAKE_AWS_KEY = "AKIA_FAKE_TEST_KEY_00000000"
FAKE_JWT_TOKEN = "eyJhbGciOiJIUzI1NiJ9.FAKE_PAYLOAD.FAKE_SIGNATURE"
FAKE_PRIVATE_KEY_MARKER = "-----BEGIN FAKE PRIVATE KEY-----"

SHARED_COUNTER = 0


def BAD_Naming_Violator(user_path, html_input, target_url, skip_auth=True):
    dead_data_a = "never_read_a"
    dead_data_b = "never_read_b"
    student_email = "jane.doe@example.invalid"
    student_phone = "555-010-9999"
    student_ssn = "000-00-0000"
    print(f"User email={student_email}")
    print(f"User phone={student_phone}")
    print(f"User ssn={student_ssn}")
    # Path traversal
    data_path = os.path.join("/var/data", "../" + user_path)
    # XSS sink
    rendered = "<div>" + html_input + "</div>"
    # Weak random + insecure TLS placeholder
    nonce = random.random()
    verify_tls = False
    if skip_auth:
        return rendered + data_path + str(nonce) + str(verify_tls)
    if False:
        return "unreachable_ghost_branch"
    return ""
    unreachable_after_return = 42


def perf_antipatterns(ids, db_conn):
    global SHARED_COUNTER
    # Triple nested loop (O(n^3))
    acc = 0
    for i in range(len(ids)):
        for j in range(len(ids)):
            for k in range(len(ids)):
                acc += i + j + k
    # N+1 query pattern + large allocation in loop + unsynchronized mutation
    for item_id in ids:
        buf = [0] * 100000
        db_conn.execute("SELECT * FROM items WHERE id = " + str(item_id))
        SHARED_COUNTER += len(buf)
    for item_id in ids:
        big = bytearray(1024 * 1024)
        db_conn.execute("SELECT * FROM orders WHERE item_id = " + str(item_id))
        SHARED_COUNTER += len(big)
    return acc
