import requests
import json
import os
from typing import Dict, List, Optional

class FinancialDataFetcher:
    """
    Fetches financial data from the BlueMutualFund API
    """
    
    def __init__(self):
        self.base_url = "https://bluemutualfund.in/server/api/company.php"
        self.api_key = "ghfkffu6378382826hhdjgk"
        
    def fetch_company_data(self, company_id: str) -> Optional[Dict]:
        """
        Fetch financial data for a specific company
        
        Args:
            company_id (str): Company identifier (e.g., 'TCS', 'HDFCBANK')
            
        Returns:
            Dict: Company financial data or None if failed
        """
        try:
            params = {
                'id': company_id,
                'api_key': self.api_key
            }
            
            response = requests.get(self.base_url, params=params, timeout=30)
            response.raise_for_status()
            
            data = response.json()
            print(f"✅ Successfully fetched data for {company_id}")
            return data
            
        except requests.exceptions.RequestException as e:
            print(f"❌ Error fetching data for {company_id}: {e}")
            return None
        except json.JSONDecodeError as e:
            print(f"❌ Error parsing JSON for {company_id}: {e}")
            return None
    
    def fetch_multiple_companies(self, company_ids: List[str]) -> Dict[str, Dict]:
        """
        Fetch financial data for multiple companies
        
        Args:
            company_ids (List[str]): List of company identifiers
            
        Returns:
            Dict: Dictionary with company_id as key and financial data as value
        """
        results = {}
        
        for company_id in company_ids:
            print(f"🔄 Fetching data for {company_id}...")
            data = self.fetch_company_data(company_id)
            
            if data:
                results[company_id] = data
            
            # Add small delay to be respectful to the API
            import time
            time.sleep(0.5)
        
        return results

# Test the API with sample companies
if __name__ == "__main__":
    fetcher = FinancialDataFetcher()
    
    # Test companies from the documentation
    test_companies = ['TCS', 'HDFCBANK', 'INFY', 'WIPRO', 'SBILIFE']
    
    print("🚀 Starting financial data fetch...")
    financial_data = fetcher.fetch_multiple_companies(test_companies)
    
    print(f"\n📊 Successfully fetched data for {len(financial_data)} companies:")
    for company_id, data in financial_data.items():
        print(f"  - {company_id}: {len(str(data))} characters of data")
    
    # Save to file for inspection
    with open('financial_data_sample.json', 'w') as f:
        json.dump(financial_data, f, indent=2)
    
    print("\n💾 Sample data saved to 'financial_data_sample.json'")
