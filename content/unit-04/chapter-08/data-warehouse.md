---
title: Data Warehouse Concepts
lastUpdated: 2024-01-15
---

# Data Warehouse Concepts

## What is a Data Warehouse?

A **Data Warehouse** is a subject-oriented, integrated, time-variant, and non-volatile collection of data in support of management's decision-making process.

### Bill Inmon's Definition

```
+--------------------------------------------------+
|            Data Warehouse Properties              |
|                  (Bill Inmon)                     |
+--------------------------------------------------+
|                                                   |
|  +---------------+     +------------------+       |
|  | Subject-      |     | Integrated       |       |
|  | Oriented      |     | (Unified view)   |       |
|  +---------------+     +------------------+       |
|                                                   |
|  +---------------+     +------------------+       |
|  | Time-Variant  |     | Non-Volatile     |       |
|  | (Historical)  |     | (Read-mostly)    |       |
|  +---------------+     +------------------+       |
|                                                   |
+--------------------------------------------------+
```

### Key Characteristics

| Property | Description | Example |
|----------|-------------|---------|
| **Subject-Oriented** | Organized by business subjects | Sales, Inventory, Customers |
| **Integrated** | Consistent data from multiple sources | Unified date formats |
| **Time-Variant** | Historical data over time | 5-10 years of data |
| **Non-Volatile** | Data is stable, not updated frequently | Loaded periodically |

---

## Data Warehouse Architecture

### Three-Tier Architecture

```
+--------------------------------------------------+
|              Presentation Tier                    |
|  +--------+  +--------+  +--------+  +--------+  |
|  |Reports |  | OLAP   |  | Dashbd |  | Mining |  |
|  +--------+  +--------+  +--------+  +--------+  |
+--------------------------------------------------+
                      |
+--------------------------------------------------+
|             Data Warehouse Tier                   |
|                                                   |
|  +--------------------------------------------+  |
|  |         Data Warehouse Server              |  |
|  |  +-----------+  +-----------+  +---------+ |  |
|  |  | Star      |  | Snowflake |  | Data    | |  |
|  |  | Schema    |  | Schema    |  | Marts   | |  |
|  |  +-----------+  +-----------+  +---------+ |  |
|  +--------------------------------------------+  |
+--------------------------------------------------+
                      |
+--------------------------------------------------+
|              Data Source Tier                     |
|  +--------+  +--------+  +--------+  +--------+  |
|  | OLTP   |  | Legacy |  | Files  |  | External| |
|  | Systems|  | Systems|  | (CSV)  |  | Data    | |
|  +--------+  +--------+  +--------+  +--------+  |
+--------------------------------------------------+
```

---

## ETL Process

### ETL Overview

**ETL** stands for **Extract, Transform, Load** - the process of moving data from source systems to the data warehouse.

```
+----------+     +------------+     +--------+     +-----------+
| Source   | --> | Extract    | --> | Transform| --> | Load      |
| Systems  |     | (Pull data)|     | (Clean) |     | (Insert)  |
+----------+     +------------+     +--------+     +-----------+
                                        |
                                        v
                              +------------------+
                              | Data Quality     |
                              | - Cleansing      |
                              | - Validation     |
                              | - Deduplication  |
                              +------------------+
```

### ETL Stages

| Stage | Tasks | Examples |
|-------|-------|----------|
| **Extract** | Pull data from sources | Read from OLTP, files, APIs |
| **Transform** | Clean and standardize | Format dates, fix typos, aggregate |
| **Load** | Insert into warehouse | Full load, incremental load |

### Data Transformation Types

```
+--------------------------------------------------+
|           Transformation Operations              |
+--------------------------------------------------+
|                                                  |
| Data Cleansing:                                  |
|   - Remove duplicates                            |
|   - Fill missing values                          |
|   - Correct errors                               |
|                                                  |
| Data Integration:                                |
|   - Schema mapping                               |
|   - Entity resolution                            |
|   - Conflict resolution                          |
|                                                  |
| Data Aggregation:                                |
|   - Summarize transactions                       |
|   - Calculate totals, averages                   |
|   - Group by time periods                        |
|                                                  |
+--------------------------------------------------+
```

---

## Dimensional Modeling

### Fact Tables

**Fact tables** store quantitative data (measurements/metrics) for analysis.

```sql
-- Fact Table: Sales_Fact
+----------+----------+---------+----------+----------+--------+----------+
| DateKey  | ProductK | StoreK  | CustomerK| Quantity | Amount | Discount |
+----------+----------+---------+----------+----------+--------+----------+
| 20240101 | 1001     | 50      | 5001     | 5        | 250.00 | 10.00    |
| 20240101 | 1002     | 51      | 5002     | 3        | 180.00 | 0.00     |
| 20240102 | 1001     | 50      | 5003     | 2        | 100.00 | 5.00     |
+----------+----------+---------+----------+----------+--------+----------+

- Measures: Quantity, Amount, Discount (numeric, aggregatable)
- Keys: Foreign keys to dimension tables
```

### Dimension Tables

**Dimension tables** contain descriptive attributes for filtering and grouping.

```sql
-- Dimension Table: Product_Dim
+----------+-------------+----------+---------+-------+
| ProductK | ProductName | Category | Brand   | Price |
+----------+-------------+----------+---------+-------+
| 1001     | Widget A    | Gadgets  | BrandX  | 50.00 |
| 1002     | Widget B    | Gadgets  | BrandY  | 60.00 |
| 1003     | Gizmo C     | Tools    | BrandX  | 75.00 |
+----------+-------------+----------+---------+-------+

-- Dimension Table: Date_Dim
+----------+------------+-------+--------+---------+-------+
| DateKey  | FullDate   | Year  | Quarter| Month   | Day   |
+----------+------------+-------+--------+---------+-------+
| 20240101 | 2024-01-01 | 2024  | Q1     | January | 1     |
| 20240102 | 2024-01-02 | 2024  | Q1     | January | 2     |
+----------+------------+-------+--------+---------+-------+
```

---

## Star Schema

### Star Schema Structure

```
                    +------------+
                    | Date_Dim   |
                    +------------+
                          |
+------------+      +------------+      +------------+
| Product_Dim| ---- | Sales_Fact | ---- | Store_Dim  |
+------------+      +------------+      +------------+
                          |
                    +------------+
                    | Customer_  |
                    | Dim        |
                    +------------+

Star Schema: Fact table at center, dimensions radiate out
```

### Star Schema Characteristics

| Feature | Description |
|---------|-------------|
| **Simple structure** | Easy to understand |
| **Denormalized dimensions** | Faster queries |
| **Direct joins** | Fact to dimension only |
| **Good for aggregations** | Optimized for OLAP |

### Star Schema SQL Example

```sql
-- Create Star Schema
CREATE TABLE Date_Dim (
    DateKey INT PRIMARY KEY,
    FullDate DATE,
    Year INT,
    Quarter VARCHAR(2),
    Month VARCHAR(20),
    DayOfWeek VARCHAR(10)
);

CREATE TABLE Product_Dim (
    ProductKey INT PRIMARY KEY,
    ProductName VARCHAR(100),
    Category VARCHAR(50),
    Brand VARCHAR(50),
    UnitPrice DECIMAL(10,2)
);

CREATE TABLE Sales_Fact (
    DateKey INT REFERENCES Date_Dim(DateKey),
    ProductKey INT REFERENCES Product_Dim(ProductKey),
    StoreKey INT REFERENCES Store_Dim(StoreKey),
    Quantity INT,
    SalesAmount DECIMAL(12,2),
    Discount DECIMAL(10,2)
);

-- Star Schema Query
SELECT
    d.Year,
    d.Quarter,
    p.Category,
    SUM(f.SalesAmount) AS TotalSales,
    SUM(f.Quantity) AS TotalUnits
FROM Sales_Fact f
JOIN Date_Dim d ON f.DateKey = d.DateKey
JOIN Product_Dim p ON f.ProductKey = p.ProductKey
WHERE d.Year = 2024
GROUP BY d.Year, d.Quarter, p.Category
ORDER BY d.Quarter, TotalSales DESC;
```

---

## Snowflake Schema

### Snowflake Schema Structure

```
                         +----------+
                         | Year_Dim |
                         +----------+
                              |
                    +------------+
                    | Date_Dim   |
                    +------------+
                          |
+----------+        +------------+        +----------+
|Brand_Dim | ----   | Sales_Fact | ----   |City_Dim  |
+----------+        +------------+        +----------+
     |                    |                    |
+------------+      +------------+       +----------+
|Product_Dim |      |Customer_Dim|       |Store_Dim |
+------------+      +------------+       +----------+

Snowflake: Dimensions normalized into sub-dimensions
```

### Star vs Snowflake

| Aspect | Star Schema | Snowflake Schema |
|--------|-------------|------------------|
| **Normalization** | Denormalized | Normalized |
| **Redundancy** | More | Less |
| **Query Complexity** | Simple | Complex |
| **Query Performance** | Faster | Slower |
| **Storage** | More | Less |
| **Maintenance** | Easier | Harder |

---

## Data Marts

### What is a Data Mart?

A **Data Mart** is a subset of a data warehouse focused on a specific business area or department.

```
+--------------------------------------------------+
|              Enterprise Data Warehouse            |
|                                                   |
|  +------------+  +------------+  +------------+  |
|  | Sales      |  | Marketing  |  | Finance    |  |
|  | Data Mart  |  | Data Mart  |  | Data Mart  |  |
|  +------------+  +------------+  +------------+  |
|                                                   |
+--------------------------------------------------+
```

### Data Mart Types

| Type | Description | Approach |
|------|-------------|----------|
| **Dependent** | Created from data warehouse | Top-down |
| **Independent** | Created directly from sources | Bottom-up |
| **Hybrid** | Combination approach | Mixed |

---

## Slowly Changing Dimensions (SCD)

### SCD Types

```
Type 0: Retain Original
- Never update dimension
- Keep original value forever

Type 1: Overwrite
- Update dimension with new value
- Lose history

Type 2: Add New Row
- Insert new row with new value
- Keep full history

Type 3: Add New Column
- Add column for new value
- Limited history (current + previous)
```

### SCD Type 2 Example

```sql
-- SCD Type 2: Full history preservation
+----------+----------+--------+-----------+-----------+--------+
| CustomerK| Name     | City   | StartDate | EndDate   | Active |
+----------+----------+--------+-----------+-----------+--------+
| 1001     | John Doe | NYC    | 2020-01-01| 2023-06-30| N      |
| 1001     | John Doe | Boston | 2023-07-01| 9999-12-31| Y      |
+----------+----------+--------+-----------+-----------+--------+

-- Query current state
SELECT * FROM Customer_Dim WHERE Active = 'Y';

-- Query historical state
SELECT * FROM Customer_Dim
WHERE CustomerK = 1001 AND '2022-06-15' BETWEEN StartDate AND EndDate;
```

### SCD Comparison

| Type | History | Storage | Complexity |
|------|---------|---------|------------|
| **Type 0** | None | Low | Low |
| **Type 1** | None | Low | Low |
| **Type 2** | Full | High | High |
| **Type 3** | Limited | Medium | Medium |

---

## Data Warehouse Metadata

### Types of Metadata

```
+--------------------------------------------------+
|              Metadata Categories                  |
+--------------------------------------------------+
|                                                   |
| Technical Metadata:                               |
|   - Table structures                             |
|   - Column definitions                           |
|   - Data types and constraints                   |
|   - ETL job definitions                          |
|                                                   |
| Business Metadata:                               |
|   - Business definitions                         |
|   - Data ownership                               |
|   - Business rules                               |
|                                                   |
| Operational Metadata:                            |
|   - ETL run statistics                           |
|   - Data lineage                                 |
|   - Usage patterns                               |
|                                                   |
+--------------------------------------------------+
```

---

## Data Quality in Data Warehouses

### Data Quality Dimensions

| Dimension | Description | Example |
|-----------|-------------|---------|
| **Accuracy** | Correct values | Valid email format |
| **Completeness** | No missing data | All required fields |
| **Consistency** | Same across sources | Uniform date format |
| **Timeliness** | Current data | Updated daily |
| **Validity** | Within valid range | Age > 0 |
| **Uniqueness** | No duplicates | Unique customer ID |

### Data Profiling

```sql
-- Data profiling queries
-- Check for NULL values
SELECT
    COUNT(*) AS Total,
    COUNT(Email) AS NonNullEmail,
    (COUNT(*) - COUNT(Email)) * 100.0 / COUNT(*) AS NullPercent
FROM Customer_Dim;

-- Check for duplicates
SELECT CustomerID, COUNT(*) as Count
FROM Customer_Dim
GROUP BY CustomerID
HAVING COUNT(*) > 1;

-- Check value distribution
SELECT City, COUNT(*) as CustomerCount
FROM Customer_Dim
GROUP BY City
ORDER BY CustomerCount DESC;
```

---

## Data Warehouse Tools

| Tool | Type | Features |
|------|------|----------|
| **Informatica** | ETL | Enterprise data integration |
| **Talend** | ETL | Open source, cloud support |
| **SSIS** | ETL | Microsoft SQL Server |
| **AWS Redshift** | Cloud DW | Columnar storage, MPP |
| **Snowflake** | Cloud DW | Elastic scaling |
| **Google BigQuery** | Cloud DW | Serverless |
| **Azure Synapse** | Cloud DW | Analytics service |

---

## Previous Year Questions

> **UGC-NET 2023**: According to Bill Inmon, data warehouse is:
>
> **Answer**: Subject-oriented, integrated, time-variant, and non-volatile

> **UGC-NET 2022**: In a star schema, dimension tables are:
>
> **Answer**: Denormalized for faster query performance

> **GATE 2021**: ETL stands for:
>
> **Answer**: Extract, Transform, Load

> **UGC-NET 2020**: A data mart is:
>
> **Answer**: A subset of data warehouse focused on specific business area

---

## Key Points to Remember

1. **Data Warehouse** = decision support, not operational
2. **ETL** = Extract, Transform, Load process
3. **Star Schema** = denormalized, fast queries
4. **Snowflake Schema** = normalized, less storage
5. **Fact tables** contain measures (numbers)
6. **Dimension tables** contain descriptions (text)
7. **SCD Type 2** preserves complete history
8. **Data Mart** = departmental subset of warehouse

---

*Add your own notes below:*

