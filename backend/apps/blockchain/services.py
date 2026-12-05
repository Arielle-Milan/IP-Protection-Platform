import hashlib
from datetime import datetime

class SimpleBlockchain:
    def __init__(self):
        self.chain = []
        self.create_genesis_block()

    def create_genesis_block(self):
        block = {
            'index': 0,
            'timestamp': datetime.utcnow().isoformat(),
            'data': 'Genesis Block',
            'previous_hash': '0',
            'hash': self.calculate_hash(0, 'Genesis Block', '0'),
        }
        self.chain.append(block)

    def calculate_hash(self, index, data, previous_hash):
        value = f"{index}{data}{previous_hash}"
        return hashlib.sha256(value.encode()).hexdigest()

    def add_block(self, data):
        previous_block = self.chain[-1]
        new_block = {
            'index': len(self.chain),
            'timestamp': datetime.utcnow().isoformat(),
            'data': data,
            'previous_hash': previous_block['hash'],
            'hash': self.calculate_hash(len(self.chain), data, previous_block['hash']),
        }
        self.chain.append(new_block)
        return new_block

blockchain = SimpleBlockchain()