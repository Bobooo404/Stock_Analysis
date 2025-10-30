import os
from supabase import create_client, Client
from typing import Dict, List, Optional
import json
from datetime import datetime

class DatabaseManager:
    """
    Manages database operations for the ML Financial Analysis system
    """
    
    def __init__(self):
        # Initialize Supabase client
        supabase_url = os.getenv('SUPABASE_URL')
        supabase_key = os.getenv('SUPABASE_SERVICE_ROLE_KEY')
        
        if not supabase_url or not supabase_key:
            raise ValueError("Supabase credentials not found in environment variables")
        
        self.supabase: Client = create_client(supabase_url, supabase_key)
        print("✅ Connected to Supabase database")
    
    def store_company_data(self, company_data: Dict) -> bool:
        """
        Store or update company data in the companies table
        
        Args:
            company_data (Dict): Company information
            
        Returns:
            bool: Success status
        """
        try:
            # Prepare data for insertion
            company_record = {
                'id': company_data.get('id'),
                'company_name': company_data.get('company_name'),
                'company_logo': company_data.get('company_logo'),
                'chart_link': company_data.get('chart_link'),
                'about_company': company_data.get('about_company'),
                'website': company_data.get('website'),
                'nse_profile': company_data.get('nse_profile'),
                'bse_profile': company_data.get('bse_profile'),
                'face_value': company_data.get('face_value'),
                'book_value': company_data.get('book_value'),
                'roce_percentage': company_data.get('roce_percentage'),
                'roe_percentage': company_data.get('roe_percentage'),
                'updated_at': datetime.now().isoformat()
            }
            
            # Use upsert to insert or update
            result = self.supabase.table('companies').upsert(company_record).execute()
            
            if result.data:
                print(f"✅ Stored company data for {company_data.get('id')}")
                return True
            else:
                print(f"❌ Failed to store company data for {company_data.get('id')}")
                return False
                
        except Exception as e:
            print(f"❌ Error storing company data: {e}")
            return False
    
    def store_analysis_results(self, company_id: str, analysis_data: Dict) -> bool:
        """
        Store ML analysis results in the analysis table
        
        Args:
            company_id (str): Company identifier
            analysis_data (Dict): Analysis results
            
        Returns:
            bool: Success status
        """
        try:
            # Generate unique analysis ID
            analysis_id = f"{company_id}_{datetime.now().strftime('%Y%m%d_%H%M%S')}"
            
            analysis_record = {
                'id': analysis_id,
                'company_id': company_id,
                'compounded_sales_growth': f"Overall: {analysis_data['category_scores']['sales_growth']:.1f}%",
                'compounded_profit_growth': f"Overall: {analysis_data['category_scores']['profit_growth']:.1f}%",
                'stock_price_cagr': f"Score: {analysis_data['overall_score']:.1f}%",
                'roe': f"Current: {analysis_data.get('roe_current', 'N/A')}%",
                'updated_at': datetime.now().isoformat()
            }
            
            result = self.supabase.table('analysis').insert(analysis_record).execute()
            
            if result.data:
                print(f"✅ Stored analysis results for {company_id}")
                return True
            else:
                print(f"❌ Failed to store analysis results for {company_id}")
                return False
                
        except Exception as e:
            print(f"❌ Error storing analysis results: {e}")
            return False
    
    def store_pros_and_cons(self, company_id: str, pros: List[str], cons: List[str]) -> bool:
        """
        Store pros and cons in the prosandcons table
        
        Args:
            company_id (str): Company identifier
            pros (List[str]): List of pros
            cons (List[str]): List of cons
            
        Returns:
            bool: Success status
        """
        try:
            records = []
            
            # Add pros
            for pro in pros:
                records.append({
                    'company_id': company_id,
                    'pros': pro,
                    'cons': None,
                    'created_at': datetime.now().isoformat()
                })
            
            # Add cons
            for con in cons:
                records.append({
                    'company_id': company_id,
                    'pros': None,
                    'cons': con,
                    'created_at': datetime.now().isoformat()
                })
            
            if records:
                result = self.supabase.table('prosandcons').insert(records).execute()
                
                if result.data:
                    print(f"✅ Stored {len(pros)} pros and {len(cons)} cons for {company_id}")
                    return True
                else:
                    print(f"❌ Failed to store pros and cons for {company_id}")
                    return False
            
            return True
            
        except Exception as e:
            print(f"❌ Error storing pros and cons: {e}")
            return False
    
    def get_company_analysis(self, company_id: str) -> Optional[Dict]:
        """
        Retrieve complete analysis for a company
        
        Args:
            company_id (str): Company identifier
            
        Returns:
            Optional[Dict]: Complete company analysis or None
        """
        try:
            # Get company data
            company_result = self.supabase.table('companies').select('*').eq('id', company_id).execute()
            
            # Get analysis data
            analysis_result = self.supabase.table('analysis').select('*').eq('company_id', company_id).execute()
            
            # Get pros and cons
            proscons_result = self.supabase.table('prosandcons').select('*').eq('company_id', company_id).execute()
            
            if company_result.data:
                company_data = company_result.data[0]
                analysis_data = analysis_result.data if analysis_result.data else []
                proscons_data = proscons_result.data if proscons_result.data else []
                
                # Separate pros and cons
                pros = [item['pros'] for item in proscons_data if item['pros']]
                cons = [item['cons'] for item in proscons_data if item['cons']]
                
                return {
                    'company': company_data,
                    'analysis': analysis_data,
                    'pros': pros,
                    'cons': cons
                }
            
            return None
            
        except Exception as e:
            print(f"❌ Error retrieving company analysis: {e}")
            return None
    
    def get_all_companies(self) -> List[Dict]:
        """
        Get all companies from the database
        
        Returns:
            List[Dict]: List of all companies
        """
        try:
            result = self.supabase.table('companies').select('*').execute()
            return result.data if result.data else []
        except Exception as e:
            print(f"❌ Error retrieving companies: {e}")
            return []

# Test database operations
if __name__ == "__main__":
    try:
        db = DatabaseManager()
        
        # Test with sample data
        sample_company = {
            'id': 'TEST_COMPANY',
            'company_name': 'Test Company Ltd',
            'company_logo': 'https://example.com/logo.png',
            'face_value': 10,
            'book_value': 500,
            'roce_percentage': 15.5,
            'roe_percentage': 18.2
        }
        
        print("🧪 Testing database operations...")
        
        # Store company data
        success = db.store_company_data(sample_company)
        print(f"Company storage: {'✅ Success' if success else '❌ Failed'}")
        
        # Store sample analysis
        sample_analysis = {
            'category_scores': {'sales_growth': 75.0, 'profit_growth': 80.0},
            'overall_score': 77.5,
            'roe_current': 18.2
        }
        
        success = db.store_analysis_results('TEST_COMPANY', sample_analysis)
        print(f"Analysis storage: {'✅ Success' if success else '❌ Failed'}")
        
        # Store pros and cons
        sample_pros = ["Strong financial performance", "Good market position"]
        sample_cons = ["High debt levels", "Declining margins"]
        
        success = db.store_pros_and_cons('TEST_COMPANY', sample_pros, sample_cons)
        print(f"Pros/Cons storage: {'✅ Success' if success else '❌ Failed'}")
        
        print("\n🎉 Database operations test completed!")
        
    except Exception as e:
        print(f"❌ Database test failed: {e}")
