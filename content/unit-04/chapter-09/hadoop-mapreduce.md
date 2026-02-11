---
title: Hadoop and MapReduce
lastUpdated: 2024-01-15
---

# Hadoop and MapReduce

## Introduction to Hadoop

**Apache Hadoop** is an open-source framework for distributed storage and processing of large datasets across clusters of commodity hardware.

### Hadoop History

```
Timeline:
2003: Google publishes GFS paper
2004: Google publishes MapReduce paper
2006: Yahoo creates Hadoop
2008: Hadoop becomes Apache project
2011: Hadoop 1.0 released
2013: Hadoop 2.0 (YARN) released
2017: Hadoop 3.0 released
```

### Why Hadoop?

```
+--------------------------------------------------+
|              Why Hadoop?                          |
+--------------------------------------------------+
|                                                   |
| Problems with Traditional Systems:               |
| - Cannot handle petabyte scale                   |
| - Vertical scaling is expensive                  |
| - Single point of failure                        |
| - Not designed for unstructured data             |
|                                                   |
| Hadoop Solutions:                                |
| + Horizontal scaling (add more nodes)            |
| + Cost-effective (commodity hardware)            |
| + Fault-tolerant (automatic recovery)            |
| + Handles all data types                         |
|                                                   |
+--------------------------------------------------+
```

---

## Hadoop Ecosystem

### Core Components

```
+--------------------------------------------------+
|              Hadoop Core Components               |
+--------------------------------------------------+
|                                                   |
|  +--------------------------------------------+  |
|  |                  YARN                      |  |
|  |        (Resource Management)               |  |
|  +--------------------------------------------+  |
|          |                        |              |
|  +---------------+      +------------------+     |
|  |   MapReduce   |      |   Other Apps     |     |
|  | (Processing)  |      | (Spark, Tez...)  |     |
|  +---------------+      +------------------+     |
|                    |                             |
|  +--------------------------------------------+  |
|  |                 HDFS                       |  |
|  |        (Distributed Storage)               |  |
|  +--------------------------------------------+  |
|                                                   |
+--------------------------------------------------+
```

### Extended Ecosystem

| Component | Purpose |
|-----------|---------|
| **HDFS** | Distributed file system |
| **MapReduce** | Batch processing |
| **YARN** | Resource management |
| **Hive** | SQL-like queries |
| **Pig** | Data flow scripting |
| **HBase** | NoSQL database |
| **Spark** | In-memory processing |
| **Kafka** | Message streaming |
| **Zookeeper** | Coordination service |
| **Oozie** | Workflow scheduling |
| **Sqoop** | Data transfer (SQL to Hadoop) |
| **Flume** | Log collection |

---

## Hadoop Architecture (YARN)

### YARN Architecture

```
+--------------------------------------------------+
|              YARN Architecture                    |
+--------------------------------------------------+
|                                                   |
|              +------------------+                 |
|              | ResourceManager  |                 |
|              | (Master)         |                 |
|              +------------------+                 |
|               /        |        \                |
|              /         |         \               |
|  +----------+   +----------+   +----------+      |
|  |NodeManager|   |NodeManager|   |NodeManager|   |
|  |(Slave)    |   |(Slave)    |   |(Slave)    |   |
|  +----------+   +----------+   +----------+      |
|  |Container |   |Container |   |Container |      |
|  |Container |   |Container |   |Container |      |
|  +----------+   +----------+   +----------+      |
|                                                   |
+--------------------------------------------------+
```

### YARN Components

| Component | Role |
|-----------|------|
| **ResourceManager** | Global resource allocation |
| **NodeManager** | Per-node resource management |
| **ApplicationMaster** | Per-application coordinator |
| **Container** | Resource allocation unit |

---

## MapReduce Programming Model

### MapReduce Concept

```
MapReduce Process:

Input Data --> Map Phase --> Shuffle/Sort --> Reduce Phase --> Output

Example: Word Count

Input:          "hello world hello"

Map:            (hello, 1)
                (world, 1)
                (hello, 1)

Shuffle/Sort:   hello -> [1, 1]
                world -> [1]

Reduce:         (hello, 2)
                (world, 1)

Output:         hello: 2
                world: 1
```

### MapReduce Phases

```
+--------------------------------------------------+
|              MapReduce Phases                     |
+--------------------------------------------------+
|                                                   |
| 1. Input Split:                                  |
|    - Divide input into chunks (64-128 MB)        |
|    - Each split processed by one mapper          |
|                                                   |
| 2. Map Phase:                                    |
|    - Process input key-value pairs               |
|    - Output intermediate key-value pairs         |
|                                                   |
| 3. Shuffle & Sort:                               |
|    - Group intermediate data by key              |
|    - Transfer data to reducers                   |
|                                                   |
| 4. Reduce Phase:                                 |
|    - Aggregate values for each key               |
|    - Write final output                          |
|                                                   |
+--------------------------------------------------+
```

### MapReduce Data Flow

```
+--------+   +--------+   +--------+
| Split 1|   | Split 2|   | Split 3|
+--------+   +--------+   +--------+
    |            |            |
    v            v            v
+--------+   +--------+   +--------+
|Mapper 1|   |Mapper 2|   |Mapper 3|
+--------+   +--------+   +--------+
    |            |            |
    +------------+------------+
                 |
                 v
        +----------------+
        | Shuffle & Sort |
        +----------------+
                 |
        +--------+--------+
        |                 |
        v                 v
   +----------+      +----------+
   | Reducer 1|      | Reducer 2|
   +----------+      +----------+
        |                 |
        v                 v
   +----------+      +----------+
   | Output 1 |      | Output 2 |
   +----------+      +----------+
```

---

## Word Count Example

### Java Implementation

```java
// Mapper Class
public class WordCountMapper extends Mapper<LongWritable, Text, Text, IntWritable> {

    private final static IntWritable one = new IntWritable(1);
    private Text word = new Text();

    @Override
    public void map(LongWritable key, Text value, Context context)
            throws IOException, InterruptedException {

        String line = value.toString();
        StringTokenizer tokenizer = new StringTokenizer(line);

        while (tokenizer.hasMoreTokens()) {
            word.set(tokenizer.nextToken());
            context.write(word, one);
        }
    }
}

// Reducer Class
public class WordCountReducer extends Reducer<Text, IntWritable, Text, IntWritable> {

    @Override
    public void reduce(Text key, Iterable<IntWritable> values, Context context)
            throws IOException, InterruptedException {

        int sum = 0;
        for (IntWritable val : values) {
            sum += val.get();
        }
        context.write(key, new IntWritable(sum));
    }
}

// Driver Class
public class WordCount {
    public static void main(String[] args) throws Exception {
        Configuration conf = new Configuration();
        Job job = Job.getInstance(conf, "word count");

        job.setJarByClass(WordCount.class);
        job.setMapperClass(WordCountMapper.class);
        job.setCombinerClass(WordCountReducer.class);
        job.setReducerClass(WordCountReducer.class);

        job.setOutputKeyClass(Text.class);
        job.setOutputValueClass(IntWritable.class);

        FileInputFormat.addInputPath(job, new Path(args[0]));
        FileOutputFormat.setOutputPath(job, new Path(args[1]));

        System.exit(job.waitForCompletion(true) ? 0 : 1);
    }
}
```

### Execution Steps

```
1. Compile:
   $ javac -classpath $HADOOP_HOME/share/hadoop/common/hadoop-common-3.x.jar \
           -classpath $HADOOP_HOME/share/hadoop/mapreduce/hadoop-mapreduce-client-core-3.x.jar \
           WordCount*.java

2. Create JAR:
   $ jar cf wc.jar WordCount*.class

3. Run Job:
   $ hadoop jar wc.jar WordCount /input/data.txt /output/wordcount
```

---

## Combiner and Partitioner

### Combiner

Mini-reducer that runs on map output (local aggregation).

```
Without Combiner:
Mapper 1: (hello, 1), (hello, 1), (world, 1)
Mapper 2: (hello, 1), (hello, 1)
         All sent to reducer over network

With Combiner:
Mapper 1: (hello, 2), (world, 1)  <- Combined locally
Mapper 2: (hello, 2)              <- Combined locally
         Less data transferred
```

### Partitioner

Determines which reducer gets which keys.

```
Default: Hash Partitioner
partition = hash(key) % numReducers

Custom Partitioner:
public class CustomPartitioner extends Partitioner<Text, IntWritable> {
    @Override
    public int getPartition(Text key, IntWritable value, int numPartitions) {
        // Custom logic to assign partition
        if (key.toString().startsWith("a")) return 0;
        else return 1;
    }
}
```

---

## MapReduce Patterns

### Common Patterns

| Pattern | Use Case | Example |
|---------|----------|---------|
| **Filtering** | Select matching records | Log analysis |
| **Aggregation** | Count, sum, average | Sales totals |
| **Sorting** | Order by key | Top-N |
| **Joining** | Combine datasets | Customer-orders |
| **Inverted Index** | Search index | Text search |

### Inverted Index Example

```
Input Documents:
Doc1: "big data hadoop"
Doc2: "hadoop mapreduce"
Doc3: "big data analytics"

Map Output:
(big, Doc1)
(data, Doc1)
(hadoop, Doc1)
(hadoop, Doc2)
(mapreduce, Doc2)
(big, Doc3)
(data, Doc3)
(analytics, Doc3)

Reduce Output (Inverted Index):
analytics -> [Doc3]
big -> [Doc1, Doc3]
data -> [Doc1, Doc3]
hadoop -> [Doc1, Doc2]
mapreduce -> [Doc2]
```

---

## MapReduce Optimization

### Optimization Techniques

```
+--------------------------------------------------+
|         MapReduce Optimization                    |
+--------------------------------------------------+
|                                                   |
| 1. Use Combiners                                 |
|    - Reduce data shuffled                        |
|                                                   |
| 2. Compress Map Output                           |
|    - Reduce network transfer                     |
|    - Snappy, LZO compression                     |
|                                                   |
| 3. Tune Number of Reducers                       |
|    - Based on data size and cluster capacity     |
|                                                   |
| 4. Avoid Map-Side Spills                         |
|    - Increase io.sort.mb                         |
|                                                   |
| 5. Speculative Execution                         |
|    - Duplicate slow tasks                        |
|                                                   |
+--------------------------------------------------+
```

### Configuration Parameters

| Parameter | Purpose | Default |
|-----------|---------|---------|
| `mapreduce.job.maps` | Number of mappers | Auto |
| `mapreduce.job.reduces` | Number of reducers | 1 |
| `mapreduce.map.memory.mb` | Map task memory | 1024 |
| `mapreduce.reduce.memory.mb` | Reduce task memory | 1024 |
| `mapreduce.task.io.sort.mb` | Sort buffer size | 100 |

---

## MapReduce vs Spark

| Aspect | MapReduce | Spark |
|--------|-----------|-------|
| **Processing** | Disk-based | In-memory |
| **Speed** | Slower | 10-100x faster |
| **Ease of Use** | Complex | Simpler API |
| **Iterative** | Poor | Excellent |
| **Streaming** | Limited | Native support |
| **Use Case** | Batch only | Batch + Real-time |

### When to Use MapReduce

```
+--------------------------------------------------+
|          When to Use MapReduce                    |
+--------------------------------------------------+
| - One-pass ETL jobs                              |
| - Memory-constrained environments                |
| - Very large datasets (> RAM of cluster)         |
| - Simple aggregations                            |
| - Existing MapReduce codebase                    |
+--------------------------------------------------+
```

---

## Running MapReduce Jobs

### Job Submission

```bash
# Submit job
$ hadoop jar myapp.jar MainClass /input /output

# Monitor job
$ hadoop job -status job_1234567890_0001

# Kill job
$ hadoop job -kill job_1234567890_0001

# View job history
$ mapred job -history /output
```

### Web Interfaces

| Interface | Port | Purpose |
|-----------|------|---------|
| ResourceManager | 8088 | Cluster management |
| JobHistory Server | 19888 | Completed job history |
| NodeManager | 8042 | Per-node details |

---

## Fault Tolerance

### How Hadoop Handles Failures

```
+--------------------------------------------------+
|           Fault Tolerance                         |
+--------------------------------------------------+
|                                                   |
| Task Failure:                                    |
| - Reschedule task on another node               |
| - Up to 4 attempts (default)                    |
|                                                   |
| Node Failure:                                    |
| - NodeManager heartbeat timeout                 |
| - Reschedule all tasks from failed node         |
|                                                   |
| Data Failure:                                    |
| - HDFS replication (3 copies default)           |
| - Read from another replica                     |
|                                                   |
| Master Failure (YARN 2.x+):                     |
| - ResourceManager HA (Active-Standby)           |
| - Automatic failover via Zookeeper              |
|                                                   |
+--------------------------------------------------+
```

---

## Previous Year Questions

> **UGC-NET 2023**: In MapReduce, the Shuffle phase is responsible for:
>
> **Answer**: Transferring map output to reducers and grouping by key

> **UGC-NET 2022**: A Combiner in MapReduce is used to:
>
> **Answer**: Perform local aggregation on map output to reduce data transfer

> **GATE 2021**: YARN in Hadoop 2.x separates:
>
> **Answer**: Resource management from data processing

> **UGC-NET 2020**: The basic unit of data input for a mapper is:
>
> **Answer**: An input split (typically 64-128 MB block)

---

## Key Points to Remember

1. **Hadoop** = distributed storage (HDFS) + processing (MapReduce/YARN)
2. **MapReduce** = map (transform) + reduce (aggregate)
3. **YARN** = cluster resource manager (Hadoop 2.x+)
4. **Combiner** = local aggregation, reduces network traffic
5. **Partitioner** = determines which reducer gets which keys
6. **Input split** = unit of work for a mapper
7. **Fault tolerance** = automatic task re-execution
8. **Data locality** = move compute to data

---

*Add your own notes below:*

