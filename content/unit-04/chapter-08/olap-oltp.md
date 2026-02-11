---
title: OLAP and OLTP
lastUpdated: 2024-01-15
---

# OLAP and OLTP

## Introduction

**OLTP** (Online Transaction Processing) and **OLAP** (Online Analytical Processing) are two fundamentally different approaches to database systems, each optimized for specific types of operations.

### OLTP vs OLAP Overview

```
+--------------------------------------------------+
|                    OLTP                           |
|  "How many widgets sold today?"                  |
|  - Day-to-day operations                         |
|  - Insert, Update, Delete                        |
|  - Current data                                  |
+--------------------------------------------------+
                      vs
+--------------------------------------------------+
|                    OLAP                           |
|  "What is the sales trend over 5 years?"        |
|  - Decision support                              |
|  - Complex queries                               |
|  - Historical data                               |
+--------------------------------------------------+
```

---

## OLTP (Online Transaction Processing)

### OLTP Characteristics

| Characteristic | Description |
|----------------|-------------|
| **Purpose** | Day-to-day business operations |
| **Users** | Clerks, customers, front-line workers |
| **Data** | Current, detailed, operational |
| **Operations** | Insert, Update, Delete, Simple queries |
| **Response Time** | Milliseconds |
| **Data Size** | Megabytes to Gigabytes |

### OLTP Architecture

```
+----------------+     +----------------+
|   Application  | --> |  OLTP Database |
|  (POS, Banking)|     |  (Normalized)  |
+----------------+     +----------------+
        |                     |
        v                     v
+----------------+     +----------------+
|  Transaction   |     | Tables (3NF)   |
|  - Order       |     | - Customers    |
|  - Payment     |     | - Orders       |
|  - Booking     |     | - Products     |
+----------------+     +----------------+
```

### OLTP Examples

```sql
-- Typical OLTP Operations

-- Insert new order
INSERT INTO Orders (OrderID, CustomerID, OrderDate, TotalAmount)
VALUES (10001, 500, CURRENT_DATE, 150.00);

-- Update inventory
UPDATE Products
SET QuantityInStock = QuantityInStock - 5
WHERE ProductID = 1001;

-- Check account balance
SELECT Balance FROM Accounts WHERE AccountID = 12345;

-- Process payment
UPDATE Accounts SET Balance = Balance - 100 WHERE AccountID = 12345;
UPDATE Accounts SET Balance = Balance + 100 WHERE AccountID = 67890;
```

---

## OLAP (Online Analytical Processing)

### OLAP Characteristics

| Characteristic | Description |
|----------------|-------------|
| **Purpose** | Business analysis and decision support |
| **Users** | Analysts, managers, executives |
| **Data** | Historical, summarized, integrated |
| **Operations** | Complex queries, aggregations |
| **Response Time** | Seconds to minutes |
| **Data Size** | Gigabytes to Terabytes |

### OLAP Architecture

```
+--------------------------------------------------+
|              OLAP System Architecture             |
+--------------------------------------------------+
                      |
              +---------------+
              |  OLAP Server  |
              +---------------+
                      |
        +-------------+-------------+
        |             |             |
+-------------+ +-------------+ +-------------+
| MOLAP       | | ROLAP       | | HOLAP       |
| (Cube)      | | (Relational)| | (Hybrid)    |
+-------------+ +-------------+ +-------------+
```

### OLAP Types

| Type | Storage | Pros | Cons |
|------|---------|------|------|
| **MOLAP** | Multidimensional cube | Fast queries | Limited scalability |
| **ROLAP** | Relational tables | Scalable | Slower queries |
| **HOLAP** | Both | Balanced | Complex |

---

## OLTP vs OLAP Comparison

| Aspect | OLTP | OLAP |
|--------|------|------|
| **Primary Purpose** | Transaction processing | Analytical queries |
| **Data Currency** | Current | Historical |
| **Data Model** | Normalized (3NF) | Denormalized (Star/Snowflake) |
| **Query Complexity** | Simple, predefined | Complex, ad-hoc |
| **Query Type** | Read/Write | Mostly Read |
| **Users** | Many concurrent | Few analysts |
| **Database Size** | MB to GB | GB to TB |
| **Response Time** | Milliseconds | Seconds to minutes |
| **Update Frequency** | Continuous | Periodic (batch) |
| **Backup** | Frequent | Less frequent |

---

## OLAP Data Cube

### Cube Structure

```
                    Time
                     |
                     |
              +------+------+
             /|            /|
            / |           / |
           /  |          /  |
          +------+------+   |
          |   |         |   |
 Product  |   +---------|---+
          |  /          |  /
          | /    Sales  | / Geography
          |/            |/
          +------+------+

Dimensions: Time, Product, Geography
Measure: Sales (Amount, Quantity)
```

### Cube Representation

```
                     Q1    Q2    Q3    Q4
                   +----+----+----+----+
        Electronics| 100| 150| 120| 180|
                   +----+----+----+----+
North   Clothing   | 80 | 90 | 85 | 110|
                   +----+----+----+----+
        Food       | 200| 220| 210| 250|
                   +----+----+----+----+

                   +----+----+----+----+
        Electronics| 120| 140| 130| 160|
                   +----+----+----+----+
South   Clothing   | 70 | 85 | 80 | 100|
                   +----+----+----+----+
        Food       | 180| 200| 190| 230|
                   +----+----+----+----+
```

---

## OLAP Operations

### Roll-Up (Drill-Up)

Aggregates data by climbing up the hierarchy.

```
Before Roll-Up (by City):
+----------+-------+
| City     | Sales |
+----------+-------+
| NYC      | 1000  |
| LA       | 800   |
| Chicago  | 600   |
+----------+-------+

After Roll-Up (by Country):
+----------+-------+
| Country  | Sales |
+----------+-------+
| USA      | 2400  |
+----------+-------+

SQL: SELECT Country, SUM(Sales) FROM Sales GROUP BY Country;
```

### Drill-Down

Navigates from less detail to more detail.

```
Before Drill-Down (by Year):
+------+-------+
| Year | Sales |
+------+-------+
| 2024 | 10000 |
+------+-------+

After Drill-Down (by Quarter):
+---------+-------+
| Quarter | Sales |
+---------+-------+
| Q1 2024 | 2000  |
| Q2 2024 | 2500  |
| Q3 2024 | 2300  |
| Q4 2024 | 3200  |
+---------+-------+

SQL: SELECT Quarter, SUM(Sales) FROM Sales
     WHERE Year = 2024 GROUP BY Quarter;
```

### Slice

Selects one dimension value, creating a sub-cube.

```
Original Cube (3D: Product x Region x Time):

Slice on Region = 'North':
                     Q1    Q2    Q3    Q4
                   +----+----+----+----+
        Electronics| 100| 150| 120| 180|
                   +----+----+----+----+
        Clothing   | 80 | 90 | 85 | 110|
                   +----+----+----+----+
        Food       | 200| 220| 210| 250|
                   +----+----+----+----+

SQL: SELECT * FROM Sales WHERE Region = 'North';
```

### Dice

Selects two or more dimension values, creating a sub-cube.

```
Dice: Region IN ('North', 'South') AND
      Product IN ('Electronics') AND
      Time IN ('Q1', 'Q2')

Result (smaller cube):
              Q1    Q2
            +----+----+
North Elec  | 100| 150|
            +----+----+
South Elec  | 120| 140|
            +----+----+

SQL: SELECT * FROM Sales
     WHERE Region IN ('North','South')
     AND Product = 'Electronics'
     AND Quarter IN ('Q1','Q2');
```

### Pivot (Rotate)

Rotates the data axes to provide alternative presentation.

```
Original View:
              Q1    Q2    Q3    Q4
            +----+----+----+----+
Electronics | 100| 150| 120| 180|
Clothing    | 80 | 90 | 85 | 110|
            +----+----+----+----+

After Pivot (swap rows and columns):
              Electronics  Clothing
            +-----------+----------+
Q1          |    100    |    80    |
Q2          |    150    |    90    |
Q3          |    120    |    85    |
Q4          |    180    |   110    |
            +-----------+----------+
```

---

## OLAP Operations Summary

```
+--------------------------------------------------+
|              OLAP Operations                      |
+--------------------------------------------------+
|                                                   |
|  ROLL-UP:    City -> State -> Country -> Total   |
|              (Less detail, more aggregation)      |
|                                                   |
|  DRILL-DOWN: Year -> Quarter -> Month -> Day     |
|              (More detail, less aggregation)      |
|                                                   |
|  SLICE:      Fix one dimension                   |
|              (2D view of 3D cube)                 |
|                                                   |
|  DICE:       Fix multiple dimensions             |
|              (Sub-cube selection)                 |
|                                                   |
|  PIVOT:      Rotate axes                         |
|              (Different perspective)              |
|                                                   |
+--------------------------------------------------+
```

---

## MDX (Multidimensional Expressions)

### MDX Query Language

```mdx
-- Basic MDX Query
SELECT
    {[Measures].[Sales Amount], [Measures].[Quantity]} ON COLUMNS,
    {[Product].[Category].Members} ON ROWS
FROM [Sales Cube]
WHERE [Time].[Year].[2024]

-- Drill-down in MDX
SELECT
    {[Measures].[Sales Amount]} ON COLUMNS,
    {[Time].[Quarter].Members} ON ROWS
FROM [Sales Cube]
WHERE [Product].[Category].[Electronics]

-- Top N in MDX
SELECT
    {[Measures].[Sales Amount]} ON COLUMNS,
    TOPCOUNT([Product].[Product Name].Members, 10, [Measures].[Sales Amount]) ON ROWS
FROM [Sales Cube]
```

---

## OLAP Implementation

### Creating OLAP Views in SQL

```sql
-- Create aggregated view for OLAP
CREATE VIEW Sales_Summary AS
SELECT
    d.Year,
    d.Quarter,
    d.Month,
    p.Category,
    p.SubCategory,
    g.Region,
    g.Country,
    SUM(f.SalesAmount) AS TotalSales,
    SUM(f.Quantity) AS TotalQuantity,
    AVG(f.UnitPrice) AS AvgPrice,
    COUNT(*) AS TransactionCount
FROM Sales_Fact f
JOIN Date_Dim d ON f.DateKey = d.DateKey
JOIN Product_Dim p ON f.ProductKey = p.ProductKey
JOIN Geography_Dim g ON f.GeoKey = g.GeoKey
GROUP BY
    ROLLUP(d.Year, d.Quarter, d.Month),
    ROLLUP(p.Category, p.SubCategory),
    ROLLUP(g.Region, g.Country);
```

### SQL OLAP Extensions

```sql
-- ROLLUP: Hierarchical subtotals
SELECT Year, Quarter, SUM(Sales) AS Total
FROM Sales_Fact
GROUP BY ROLLUP(Year, Quarter);

-- Result:
-- 2024  Q1   1000
-- 2024  Q2   1200
-- 2024  NULL 2200  <- Subtotal for 2024
-- NULL  NULL 2200  <- Grand total

-- CUBE: All combinations
SELECT Year, Region, SUM(Sales) AS Total
FROM Sales_Fact
GROUP BY CUBE(Year, Region);

-- GROUPING SETS: Specific combinations
SELECT Year, Quarter, Region, SUM(Sales)
FROM Sales_Fact
GROUP BY GROUPING SETS (
    (Year, Quarter),
    (Year, Region),
    ()
);
```

---

## OLAP Tools and Products

| Tool | Vendor | Type |
|------|--------|------|
| **SQL Server Analysis Services** | Microsoft | MOLAP/ROLAP |
| **Oracle OLAP** | Oracle | MOLAP |
| **IBM Cognos** | IBM | ROLAP |
| **SAP BW** | SAP | MOLAP |
| **Tableau** | Salesforce | Visualization |
| **Power BI** | Microsoft | Visualization |
| **Apache Kylin** | Open Source | MOLAP |

---

## OLAP Performance Optimization

### Aggregation Strategies

```
+--------------------------------------------------+
|           Aggregation Design                      |
+--------------------------------------------------+
|                                                   |
| Pre-computed Aggregations:                        |
|   - Store frequently used summaries              |
|   - Trade storage for speed                      |
|                                                   |
| Lazy Aggregation:                                |
|   - Compute on demand                            |
|   - Less storage, slower queries                 |
|                                                   |
| Hybrid:                                          |
|   - Pre-compute common aggregations             |
|   - Compute rare aggregations on demand          |
|                                                   |
+--------------------------------------------------+
```

### Bitmap Indexes

```
Product Category (Bitmap Index):

           Electronics  Clothing  Food
Row 1:        1           0        0
Row 2:        0           1        0
Row 3:        0           0        1
Row 4:        1           0        0
Row 5:        0           1        0

Query: WHERE Category = 'Electronics' AND Region = 'North'
-> AND operation on bitmap indexes (very fast)
```

---

## Real-World Example

### E-Commerce OLTP and OLAP

```
OLTP Operations (Real-time):
- Customer places order
- Payment processing
- Inventory update
- Shipping notification

OLAP Queries (Analytics):
- "What products sell best in summer?"
- "Which customer segment is most profitable?"
- "How do sales compare year-over-year?"
- "What is the trend in returns by category?"

Data Flow:
+----------+     +--------+     +------------+
| OLTP DB  | --> |  ETL   | --> | Data       |
| (Orders) |     | Nightly|     | Warehouse  |
+----------+     +--------+     +------------+
                                      |
                                      v
                                +------------+
                                | OLAP Cube  |
                                | (Analysis) |
                                +------------+
```

---

## Previous Year Questions

> **UGC-NET 2023**: Roll-up operation in OLAP:
>
> **Answer**: Aggregates data by climbing up a concept hierarchy

> **UGC-NET 2022**: Which type of OLAP stores data in multidimensional arrays?
>
> **Answer**: MOLAP (Multidimensional OLAP)

> **GATE 2021**: OLTP systems are optimized for:
>
> **Answer**: Fast transaction processing with frequent updates

> **UGC-NET 2020**: The slice operation in OLAP:
>
> **Answer**: Selects a single value for one dimension, creating a sub-cube

---

## Key Points to Remember

1. **OLTP** = operational, current data, many users
2. **OLAP** = analytical, historical data, complex queries
3. **MOLAP** = cube storage, fast but limited
4. **ROLAP** = relational storage, scalable but slower
5. **Roll-up** = aggregate (less detail)
6. **Drill-down** = disaggregate (more detail)
7. **Slice** = fix one dimension
8. **Dice** = fix multiple dimensions
9. **Pivot** = rotate view

---

*Add your own notes below:*

