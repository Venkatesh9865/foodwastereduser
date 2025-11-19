"""
Quick test script to verify backend is running
Run this to check if backend API is accessible
"""

import requests
import sys

def test_backend():
    """Test if backend API is running and accessible"""
    print("=" * 50)
    print("Testing Backend API Connection")
    print("=" * 50)
    print()
    
    api_url = "http://localhost:5000/api/health"
    
    try:
        print(f"Connecting to {api_url}...")
        response = requests.get(api_url, timeout=5)
        
        if response.status_code == 200:
            data = response.json()
            print("✅ SUCCESS: Backend is running!")
            print()
            print("Response:")
            print(f"  Status: {data.get('status', 'unknown')}")
            print(f"  Service: {data.get('service', 'unknown')}")
            print(f"  Version: {data.get('version', 'unknown')}")
            print()
            print("=" * 50)
            print("✅ Backend is ready to use!")
            print("=" * 50)
            return True
        else:
            print(f"❌ ERROR: Backend returned status code {response.status_code}")
            print(f"Response: {response.text}")
            return False
            
    except requests.exceptions.ConnectionError:
        print("❌ ERROR: Cannot connect to backend")
        print()
        print("Possible causes:")
        print("  1. Backend server is not running")
        print("  2. Backend is running on a different port")
        print("  3. Firewall is blocking the connection")
        print()
        print("Solution:")
        print("  1. Start backend: run 'start_backend.bat'")
        print("  2. Or manually: cd python_backend && python api_server.py")
        print()
        return False
        
    except requests.exceptions.Timeout:
        print("❌ ERROR: Connection timeout")
        print("Backend might be slow to respond")
        return False
        
    except Exception as e:
        print(f"❌ ERROR: {str(e)}")
        return False

if __name__ == "__main__":
    try:
        success = test_backend()
        sys.exit(0 if success else 1)
    except KeyboardInterrupt:
        print("\n\nTest interrupted by user")
        sys.exit(1)

