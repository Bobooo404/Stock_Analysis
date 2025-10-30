-- Create the companies table
CREATE TABLE IF NOT EXISTS companies (
  id VARCHAR(255) PRIMARY KEY,
  company_logo VARCHAR(255),
  company_name VARCHAR(255),
  chart_link VARCHAR(255),
  about_company TEXT,
  website VARCHAR(255),
  nse_profile VARCHAR(255),
  bse_profile VARCHAR(255),
  face_value INTEGER,
  book_value INTEGER,
  roce_percentage DECIMAL(12,2),
  roe_percentage DECIMAL(12,2),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create the analysis table
CREATE TABLE IF NOT EXISTS analysis (
  id VARCHAR(10) PRIMARY KEY,
  company_id VARCHAR(10) NOT NULL,
  compounded_sales_growth VARCHAR(50) NOT NULL,
  compounded_profit_growth VARCHAR(50) NOT NULL,
  stock_price_cagr VARCHAR(50) NOT NULL,
  roe VARCHAR(50) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  FOREIGN KEY (company_id) REFERENCES companies(id)
);

-- Create the prosandcons table
CREATE TABLE IF NOT EXISTS prosandcons (
  id SERIAL PRIMARY KEY,
  company_id VARCHAR(255),
  pros VARCHAR(255),
  cons VARCHAR(255),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  FOREIGN KEY (company_id) REFERENCES companies(id)
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_analysis_company_id ON analysis(company_id);
CREATE INDEX IF NOT EXISTS idx_prosandcons_company_id ON prosandcons(company_id);
