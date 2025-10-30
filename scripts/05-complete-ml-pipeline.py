#!/usr/bin/env python3
"""
Complete ML Financial Analysis Pipeline
Integrates data fetching, ML analysis, and database storage
"""

import sys
import json
from typing import List, Dict
from datetime import datetime

# Import our custom modules
from scripts.fetch_financial_data import FinancialDataFetcher
from scripts.ml_analysis_engine import MLFinancialAnalyzer
from scripts.database_operations import DatabaseManager

class MLFinancialPipeline:
    """
    Complete pipeline for ML financial analysis
    """
    
    def __init__(self):
        self.data_fetcher = FinancialDataFetcher()
        self.ml_analyzer = MLFinancialAnalyzer()
        self.db_manager = DatabaseManager()
        
        print("🚀 ML Financial Analysis Pipeline initialized")
    
    def run_complete_analysis(self, company_ids: List[str]) -> Dict:
        """
        Run complete analysis pipeline for given companies
        
        Args:
            company_ids (List[str]): List of company identifiers
            
        Returns:
            Dict: Pipeline execution results
        """
        results = {
            'processed_companies': 0,
            'successful_analyses': 0,
            'failed_companies': [],
            'execution_time': None,
            'summary': {}
        }
        
        start_time = datetime.now()
        
        print(f"📊 Starting analysis for {len(company_ids)} companies...")
        
        for company_id in company_ids:
            try:
                print(f"\n🔄 Processing {company_id}...")
                
                # Step 1: Fetch financial data
                print(f"  📥 Fetching data...")
                company_data = self.data_fetcher.fetch_company_data(company_id)
                
                if not company_data:
                    print(f"  ❌ Failed to fetch data for {company_id}")
                    results['failed_companies'].append(company_id)
                    continue
                
                # Step 2: Store company data
                print(f"  💾 Storing company data...")
                self.db_manager.store_company_data(company_data)
                
                # Step 3: Extract metrics and perform ML analysis
                print(f"  🤖 Performing ML analysis...")
                metrics = self.ml_analyzer.extract_financial_metrics(company_data)
                analysis = self.ml_analyzer.analyze_company_performance(metrics)
                
                # Step 4: Generate pros and cons
                print(f"  📝 Generating insights...")
                pros, cons = self.ml_analyzer.generate_pros_and_cons(analysis, metrics)
                
                # Step 5: Store analysis results
                print(f"  💾 Storing analysis results...")
                self.db_manager.store_analysis_results(company_id, analysis)
                self.db_manager.store_pros_and_cons(company_id, pros, cons)
                
                # Update results
                results['processed_companies'] += 1
                results['successful_analyses'] += 1
                results['summary'][company_id] = {
                    'overall_score': analysis['overall_score'],
                    'recommendation': analysis['recommendation'],
                    'pros_count': len(pros),
                    'cons_count': len(cons)
                }
                
                print(f"  ✅ Completed analysis for {company_id} (Score: {analysis['overall_score']:.1f})")
                
            except Exception as e:
                print(f"  ❌ Error processing {company_id}: {e}")
                results['failed_companies'].append(company_id)
                results['processed_companies'] += 1
        
        # Calculate execution time
        end_time = datetime.now()
        results['execution_time'] = str(end_time - start_time)
        
        return results
    
    def generate_analysis_report(self, results: Dict) -> str:
        """
        Generate a comprehensive analysis report
        
        Args:
            results (Dict): Pipeline execution results
            
        Returns:
            str: Formatted report
        """
        report = f"""
🎯 ML FINANCIAL ANALYSIS REPORT
{'='*50}

📊 EXECUTION SUMMARY:
  • Total Companies Processed: {results['processed_companies']}
  • Successful Analyses: {results['successful_analyses']}
  • Failed Companies: {len(results['failed_companies'])}
  • Execution Time: {results['execution_time']}

📈 COMPANY ANALYSIS RESULTS:
"""
        
        for company_id, summary in results['summary'].items():
            report += f"""
  🏢 {company_id}:
    • Overall Score: {summary['overall_score']:.1f}/100
    • Recommendation: {summary['recommendation']}
    • Pros: {summary['pros_count']} | Cons: {summary['cons_count']}
"""
        
        if results['failed_companies']:
            report += f"\n❌ FAILED COMPANIES: {', '.join(results['failed_companies'])}"
        
        report += f"\n\n🎉 Analysis completed at {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}"
        
        return report

def main():
    """Main execution function"""
    
    # List of companies to analyze (from the documentation)
    companies_to_analyze = [
        'TCS', 'HDFCBANK', 'INFY', 'WIPRO', 'SBILIFE',
        'RELIANCE', 'BHARTIARTL', 'ICICIBANK', 'KOTAKBANK', 'ASIANPAINT'
    ]
    
    try:
        # Initialize pipeline
        pipeline = MLFinancialPipeline()
        
        # Run complete analysis
        print("🚀 Starting ML Financial Analysis Pipeline...")
        results = pipeline.run_complete_analysis(companies_to_analyze)
        
        # Generate and display report
        report = pipeline.generate_analysis_report(results)
        print(report)
        
        # Save report to file
        with open(f'ml_analysis_report_{datetime.now().strftime("%Y%m%d_%H%M%S")}.txt', 'w') as f:
            f.write(report)
        
        print(f"\n💾 Report saved to file")
        print(f"🎉 Pipeline execution completed successfully!")
        
        return 0
        
    except Exception as e:
        print(f"❌ Pipeline execution failed: {e}")
        return 1

if __name__ == "__main__":
    sys.exit(main())
