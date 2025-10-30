import pandas as pd
import numpy as np
from typing import Dict, List, Tuple, Optional
import json
import re

class MLFinancialAnalyzer:
    """
    Machine Learning Financial Analysis Engine
    Analyzes financial data and generates insights with pros/cons
    """
    
    def __init__(self):
        self.analysis_criteria = {
            'sales_growth_thresholds': {'excellent': 20, 'good': 15, 'average': 10, 'poor': 5},
            'profit_growth_thresholds': {'excellent': 25, 'good': 20, 'average': 15, 'poor': 10},
            'roe_thresholds': {'excellent': 20, 'good': 15, 'average': 12, 'poor': 8},
            'debt_ratio_thresholds': {'excellent': 0.3, 'good': 0.5, 'average': 0.7, 'poor': 1.0}
        }
    
    def extract_financial_metrics(self, company_data: Dict) -> Dict:
        """
        Extract key financial metrics from company data
        
        Args:
            company_data (Dict): Raw financial data from API
            
        Returns:
            Dict: Processed financial metrics
        """
        metrics = {
            'company_id': company_data.get('id', ''),
            'company_name': company_data.get('company_name', ''),
            'sales_growth_3y': self._extract_percentage(company_data.get('sales_growth_3y', '0%')),
            'sales_growth_5y': self._extract_percentage(company_data.get('sales_growth_5y', '0%')),
            'sales_growth_10y': self._extract_percentage(company_data.get('sales_growth_10y', '0%')),
            'profit_growth_3y': self._extract_percentage(company_data.get('profit_growth_3y', '0%')),
            'profit_growth_5y': self._extract_percentage(company_data.get('profit_growth_5y', '0%')),
            'profit_growth_10y': self._extract_percentage(company_data.get('profit_growth_10y', '0%')),
            'roe_current': self._extract_percentage(company_data.get('roe_percentage', '0')),
            'roce_current': self._extract_percentage(company_data.get('roce_percentage', '0')),
            'book_value': float(company_data.get('book_value', 0)),
            'face_value': float(company_data.get('face_value', 0))
        }
        
        return metrics
    
    def _extract_percentage(self, value: str) -> float:
        """Extract percentage value from string"""
        if isinstance(value, (int, float)):
            return float(value)
        
        # Extract number from string like "15%" or "15.5%"
        match = re.search(r'(\d+\.?\d*)', str(value))
        return float(match.group(1)) if match else 0.0
    
    def analyze_company_performance(self, metrics: Dict) -> Dict:
        """
        Perform ML-based analysis on company performance
        
        Args:
            metrics (Dict): Financial metrics
            
        Returns:
            Dict: Analysis results with scores and insights
        """
        analysis = {
            'company_id': metrics['company_id'],
            'company_name': metrics['company_name'],
            'overall_score': 0,
            'category_scores': {},
            'strengths': [],
            'weaknesses': [],
            'recommendation': ''
        }
        
        # Sales Growth Analysis
        sales_score = self._analyze_growth_trend(
            [metrics['sales_growth_3y'], metrics['sales_growth_5y'], metrics['sales_growth_10y']],
            self.analysis_criteria['sales_growth_thresholds']
        )
        analysis['category_scores']['sales_growth'] = sales_score
        
        # Profit Growth Analysis
        profit_score = self._analyze_growth_trend(
            [metrics['profit_growth_3y'], metrics['profit_growth_5y'], metrics['profit_growth_10y']],
            self.analysis_criteria['profit_growth_thresholds']
        )
        analysis['category_scores']['profit_growth'] = profit_score
        
        # ROE Analysis
        roe_score = self._score_metric(metrics['roe_current'], self.analysis_criteria['roe_thresholds'])
        analysis['category_scores']['roe'] = roe_score
        
        # Calculate overall score
        analysis['overall_score'] = np.mean([sales_score, profit_score, roe_score])
        
        # Generate insights
        analysis['strengths'], analysis['weaknesses'] = self._generate_insights(metrics, analysis['category_scores'])
        analysis['recommendation'] = self._generate_recommendation(analysis['overall_score'])
        
        return analysis
    
    def _analyze_growth_trend(self, growth_values: List[float], thresholds: Dict) -> float:
        """Analyze growth trend and return score"""
        avg_growth = np.mean([g for g in growth_values if g > 0])
        return self._score_metric(avg_growth, thresholds)
    
    def _score_metric(self, value: float, thresholds: Dict) -> float:
        """Score a metric based on thresholds"""
        if value >= thresholds['excellent']:
            return 90 + min(10, (value - thresholds['excellent']) / 5)
        elif value >= thresholds['good']:
            return 75 + (value - thresholds['good']) / (thresholds['excellent'] - thresholds['good']) * 15
        elif value >= thresholds['average']:
            return 60 + (value - thresholds['average']) / (thresholds['good'] - thresholds['average']) * 15
        elif value >= thresholds['poor']:
            return 40 + (value - thresholds['poor']) / (thresholds['average'] - thresholds['poor']) * 20
        else:
            return max(0, 40 - (thresholds['poor'] - value) * 2)
    
    def _generate_insights(self, metrics: Dict, scores: Dict) -> Tuple[List[str], List[str]]:
        """Generate strengths and weaknesses based on analysis"""
        strengths = []
        weaknesses = []
        
        # Sales Growth Insights
        if scores['sales_growth'] >= 80:
            strengths.append(f"Strong sales growth with consistent performance over multiple years")
        elif scores['sales_growth'] < 50:
            weaknesses.append(f"Poor sales growth performance needs improvement")
        
        # Profit Growth Insights
        if scores['profit_growth'] >= 80:
            strengths.append(f"Excellent profit growth indicating efficient operations")
        elif scores['profit_growth'] < 50:
            weaknesses.append(f"Declining profit margins require attention")
        
        # ROE Insights
        if scores['roe'] >= 80:
            strengths.append(f"High ROE of {metrics['roe_current']:.1f}% shows efficient use of equity")
        elif scores['roe'] < 50:
            weaknesses.append(f"Low ROE of {metrics['roe_current']:.1f}% indicates poor equity utilization")
        
        # Book Value Insights
        if metrics['book_value'] > 500:
            strengths.append(f"Strong book value of ₹{metrics['book_value']} per share")
        
        return strengths, weaknesses
    
    def _generate_recommendation(self, overall_score: float) -> str:
        """Generate investment recommendation based on overall score"""
        if overall_score >= 85:
            return "STRONG BUY - Excellent fundamentals across all metrics"
        elif overall_score >= 75:
            return "BUY - Good performance with strong growth potential"
        elif overall_score >= 65:
            return "HOLD - Average performance, monitor for improvements"
        elif overall_score >= 50:
            return "WEAK HOLD - Below average performance, consider alternatives"
        else:
            return "SELL - Poor fundamentals, high risk investment"
    
    def generate_pros_and_cons(self, analysis: Dict, metrics: Dict) -> Tuple[List[str], List[str]]:
        """
        Generate detailed pros and cons for the company
        
        Args:
            analysis (Dict): Analysis results
            metrics (Dict): Financial metrics
            
        Returns:
            Tuple[List[str], List[str]]: Pros and cons lists
        """
        pros = []
        cons = []
        
        # Based on scores
        if analysis['category_scores']['sales_growth'] >= 75:
            pros.append(f"Company has delivered good sales growth over the past years")
        else:
            cons.append(f"Company has delivered poor sales growth over past years")
        
        if analysis['category_scores']['profit_growth'] >= 75:
            pros.append(f"Strong profit growth indicates efficient management")
        else:
            cons.append(f"Declining profit growth raises concerns about operational efficiency")
        
        if metrics['roe_current'] >= 15:
            pros.append(f"Company has a good return on equity (ROE) of {metrics['roe_current']:.1f}%")
        else:
            cons.append(f"Company has a low return on equity of {metrics['roe_current']:.1f}%")
        
        # Add more specific insights
        if metrics['book_value'] > 1000:
            pros.append(f"High book value of ₹{metrics['book_value']} indicates strong asset base")
        
        if analysis['overall_score'] >= 80:
            pros.append("Company shows consistent performance across multiple financial metrics")
        elif analysis['overall_score'] < 60:
            cons.append("Overall financial performance is below industry standards")
        
        return pros, cons

# Test the ML analysis
if __name__ == "__main__":
    analyzer = MLFinancialAnalyzer()
    
    # Sample company data (would come from API)
    sample_data = {
        'id': 'TCS',
        'company_name': 'Tata Consultancy Services Ltd',
        'sales_growth_3y': '14%',
        'sales_growth_5y': '10%',
        'sales_growth_10y': '11%',
        'profit_growth_3y': '12%',
        'profit_growth_5y': '8%',
        'profit_growth_10y': '9%',
        'roe_percentage': 47.4,
        'roce_percentage': 64.3,
        'book_value': 281,
        'face_value': 1
    }
    
    print("🤖 Starting ML Financial Analysis...")
    
    # Extract metrics
    metrics = analyzer.extract_financial_metrics(sample_data)
    print(f"📊 Extracted metrics for {metrics['company_name']}")
    
    # Perform analysis
    analysis = analyzer.analyze_company_performance(metrics)
    print(f"🎯 Overall Score: {analysis['overall_score']:.1f}/100")
    print(f"📈 Recommendation: {analysis['recommendation']}")
    
    # Generate pros and cons
    pros, cons = analyzer.generate_pros_and_cons(analysis, metrics)
    print(f"\n✅ Pros ({len(pros)}):")
    for pro in pros:
        print(f"  • {pro}")
    
    print(f"\n❌ Cons ({len(cons)}):")
    for con in cons:
        print(f"  • {con}")
    
    print("\n🎉 ML Analysis completed successfully!")
