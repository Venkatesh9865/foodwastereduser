#!/usr/bin/env python3
"""
Simple waste storage system
"""

import json
from datetime import datetime
from pathlib import Path

class WasteStorage:
    def __init__(self, storage_file="waste_entries.json"):
        self.storage_file = Path(storage_file)
        self.entries = self.load_entries()
    
    def load_entries(self):
        """Load waste entries from file"""
        if self.storage_file.exists():
            try:
                with open(self.storage_file, 'r') as f:
                    return json.load(f)
            except:
                return []
        return []
    
    def save_entries(self):
        """Save waste entries to file"""
        try:
            with open(self.storage_file, 'w') as f:
                json.dump(self.entries, f, indent=2)
            return True
        except:
            return False
    
    def add_entry(self, entry_data):
        """Add new waste entry"""
        entry = {
            'id': str(len(self.entries) + 1),
            'timestamp': datetime.now().isoformat(),
            **entry_data
        }
        self.entries.append(entry)
        self.save_entries()
        return entry
    
    def get_entries(self, limit=None):
        """Get waste entries"""
        if limit:
            return self.entries[-limit:]
        return self.entries
    
    def get_stats(self):
        """Get waste statistics"""
        total_entries = len(self.entries)
        total_weight = sum(float(entry.get('quantity', 0)) for entry in self.entries)
        
        types = {}
        for entry in self.entries:
            waste_type = entry.get('type', 'unknown')
            types[waste_type] = types.get(waste_type, 0) + 1
        
        return {
            'total_entries': total_entries,
            'total_weight': round(total_weight, 2),
            'types_breakdown': types,
            'latest_entry': self.entries[-1] if self.entries else None
        }