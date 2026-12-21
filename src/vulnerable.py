"""Deliberate SAST, secret, and lint fixtures for FULL_FAIL."""

import hashlib
import os
import pickle
import subprocess

API_SECRET = "AKIA_FAKE_TEST_SECRET_KEY_1234567890"
DB_PASSWORD = "Password123!HardcodedTestOnly"


def unsafe_eval(user_input):
    """Code injection via eval."""
    return eval(user_input)


def unsafe_exec(host):
    """Command injection via shell=True."""
    return subprocess.run("ping -c 1 " + host, shell=True, check=False)


def unsafe_sql(user_id):
    """SQL injection via string concat."""
    return "SELECT * FROM users WHERE id = '" + str(user_id) + "'"


def unsafe_pickle(payload):
    """Insecure deserialization."""
    return pickle.loads(payload)


def weak_hash(secret):
    """Weak crypto MD5."""
    return hashlib.md5(secret.encode("utf-8")).hexdigest()


def smell_cluster(x):
    """Multiple lint defects and bare except."""
    unused_a = 1
    unused_b = 2
    unused_c = 3
    try:
        if x == 1:
            return len(API_SECRET) + len(DB_PASSWORD) + os.getpid()
    except:
        pass
    return 0
