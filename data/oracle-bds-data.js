// 本文件由 scripts/build-data.js 自动生成，请勿手动编辑。
// 数据源: oracle-bds-application-version-info.json
window.CLOUD_DATA = window.CLOUD_DATA || {};
window.CLOUD_DATA.oracle = {
  "dataAsOf": "2026-12-31",
  "standardSupportPolicy": {
    "source": "https://docs.oracle.com/en-us/iaas/Content/bigdata/overview.htm",
    "note": {
      "en": "Big Data Service ships software updates on a quarterly cadence (ODH component updates, CVE fixes, OS updates). A cluster is supported only while its BDS version is the latest release (N) or one of the two releases before it (N-1, N-2); Oracle publishes no fixed calendar end-of-support dates. Components are delivered as part of Oracle Distribution including Apache Hadoop (ODH).",
      "zh": "Big Data Service 按季度发布软件更新（ODH 组件更新、CVE 修复、OS 更新）。仅当集群的 BDS 版本为最新版本（N）或其之前的两个版本（N-1、N-2）时才获得支持；Oracle 不公布固定的支持截止日期。组件以 Oracle Distribution including Apache Hadoop（ODH）的形式交付。"
    }
  },
  "applicationDescriptions": {
    "Apache Ambari": {
      "en": "Apache Ambari, a web-based platform for provisioning, managing, and monitoring the cluster's Hadoop services.",
      "zh": "Apache Ambari，一个基于 Web 的平台，用于 provisioning、管理和监控集群的 Hadoop 服务。"
    },
    "Apache Flink": {
      "en": "Apache Flink, a distributed engine for stateful stream and batch processing.",
      "zh": "Apache Flink，一套用于有状态流式与批量数据处理的分布式引擎。"
    },
    "Apache Flume": {
      "en": "Apache Flume, a distributed system for collecting, aggregating, and moving large amounts of log data.",
      "zh": "Apache Flume，一个用于采集、聚合和移动海量日志数据的分布式系统。"
    },
    "Apache HBase": {
      "en": "Apache HBase, a distributed, column-oriented NoSQL database built on HDFS for real-time random read/write access.",
      "zh": "Apache HBase，构建在 HDFS 之上的分布式列式 NoSQL 数据库，支持实时随机读写访问。"
    },
    "Apache Hadoop (HDFS, YARN, MR)": {
      "en": "Apache Hadoop, the core distributed storage (HDFS), resource management (YARN) and batch processing (MapReduce) framework.",
      "zh": "Apache Hadoop，核心的分布式存储（HDFS）、资源管理（YARN）与批处理（MapReduce）框架。"
    },
    "Apache Hive": {
      "en": "Apache Hive, a data warehouse system providing SQL-like querying over large datasets stored in HDFS or object storage.",
      "zh": "Apache Hive，一套数据仓库系统，可对存储在 HDFS 或对象存储中的大规模数据集进行类 SQL 查询。"
    },
    "Apache Hue": {
      "en": "A web-based interface for browsing HDFS, running Hive queries, and managing workflows.",
      "zh": "一个基于 Web 的界面，用于浏览 HDFS、运行 Hive 查询并管理工作流。"
    },
    "Apache JupyterHub": {
      "en": "A multi-user server that spawns and manages an individual Jupyter notebook server for each user.",
      "zh": "一个多用户服务器，可为每位用户派生并管理独立的 Jupyter 笔记本服务。"
    },
    "Apache Kafka": {
      "en": "Apache Kafka, a distributed event streaming platform for building real-time data pipelines and messaging systems.",
      "zh": "Apache Kafka，一个分布式事件流平台，用于构建实时数据管道与消息系统。"
    },
    "Apache Livy": {
      "en": "Apache Livy, a REST interface for submitting and managing Spark jobs from remote applications.",
      "zh": "Apache Livy，一个 REST 接口，供远端应用提交与管理 Spark 作业。"
    },
    "Apache Oozie": {
      "en": "Apache Oozie, a workflow scheduler for coordinating and managing Hadoop jobs.",
      "zh": "Apache Oozie，一个用于协调与管理 Hadoop 作业的工作流调度器。"
    },
    "Apache Parquet MR": {
      "en": "Apache Parquet MR, the Java implementation of the Parquet columnar file format used by MapReduce, Hive and Spark.",
      "zh": "Apache Parquet MR，Parquet 列式文件格式的 Java 实现，供 MapReduce、Hive、Spark 等读写 Parquet 文件。"
    },
    "Apache Ranger": {
      "en": "Apache Ranger, a centralized framework for managing data security, authorization, and auditing across the cluster.",
      "zh": "Apache Ranger，一个集中式框架，用于管理集群的数据安全、授权与审计。"
    },
    "Apache Spark": {
      "en": "Apache Spark, a unified analytics engine for large-scale batch processing, streaming, SQL, and machine learning.",
      "zh": "Apache Spark，一套统一的分析引擎，支持大规模批处理、流处理、SQL 与机器学习。"
    },
    "Apache Sqoop": {
      "en": "Apache Sqoop, a tool for transferring bulk data between Hadoop and relational databases.",
      "zh": "Apache Sqoop，一个用于在 Hadoop 与关系型数据库之间批量传输数据的工具。"
    },
    "Apache Tez": {
      "en": "Apache Tez, a data processing framework that provides a faster execution engine underneath Hive and Pig.",
      "zh": "Apache Tez，一套数据处理框架，为 Hive 和 Pig 提供更快速的执行引擎。"
    },
    "Apache ZooKeeper": {
      "en": "Apache ZooKeeper, a distributed coordination service used for configuration, naming, and synchronization across cluster services.",
      "zh": "Apache ZooKeeper，一个分布式协调服务，用于集群各服务间的配置、命名与同步。"
    },
    "Default Java runtime": {
      "en": "The default Java runtime that ODH components run on.",
      "zh": "ODH 各组件默认使用的 Java 运行时。"
    },
    "HDFS Connector": {
      "en": "The OCI HDFS Connector, letting Hadoop and Spark read and write OCI Object Storage as a Hadoop-compatible filesystem.",
      "zh": "OCI HDFS Connector，使 Hadoop 和 Spark 能将 OCI 对象存储当作 Hadoop 兼容文件系统进行读写。"
    },
    "InfrSolr": {
      "en": "Ambari Infra Solr, the embedded Solr instance that stores and indexes Apache Ranger audit logs.",
      "zh": "Ambari Infra Solr，内置的 Solr 实例，用于存储并索引 Apache Ranger 审计日志。"
    },
    "Kerberos": {
      "en": "MIT Kerberos, providing network authentication for secure (Kerberized) clusters.",
      "zh": "MIT Kerberos，为安全（启用 Kerberos 的）集群提供网络身份认证。"
    },
    "ODH Utilities": {
      "en": "ODH Utilities, Oracle's helper tools and libraries bundled with ODH for cluster operations.",
      "zh": "ODH Utilities，随 ODH 一同提供的 Oracle 辅助工具与库，用于集群运维。"
    },
    "ORAAH": {
      "en": "Oracle R Advanced Analytics for Hadoop (ORAAH), an R interface for running parallel analytics and machine learning on Hadoop and Spark.",
      "zh": "Oracle R Advanced Analytics for Hadoop（ORAAH），一个 R 语言接口，可在 Hadoop 与 Spark 上运行并行分析与机器学习。"
    },
    "Python": {
      "en": "The Python runtime versions available for writing Spark, Hive, and Hadoop Streaming applications.",
      "zh": "Python 运行时及相关包管理工具，可用于编写 Spark、Hive、Hadoop Streaming 等应用与脚本。"
    },
    "Scala": {
      "en": "The Scala runtime version used to compile and run Spark and other JVM-based big data applications.",
      "zh": "Scala 运行时，用于编译和运行 Spark 及其他基于 JVM 的大数据应用。"
    },
    "Schema Registry": {
      "en": "Schema Registry, a central repository for managing and versioning Kafka message schemas.",
      "zh": "Schema Registry，一个集中式仓库，用于管理 Kafka 消息的 Schema 及其版本。"
    },
    "Trino": {
      "en": "Trino, a distributed SQL query engine for fast interactive analytics across heterogeneous data sources.",
      "zh": "Trino，一个分布式 SQL 查询引擎，可跨异构数据源进行快速交互式分析。"
    }
  },
  "releases": [
    "ODH 2.2.2",
    "ODH 2.2.1",
    "ODH 2.2.0",
    "ODH 2.x",
    "ODH 1.x"
  ],
  "releaseInfo": {
    "ODH 2.2.0": {
      "title": "ODH 2.2.x Component Versions",
      "hadoopBase": null,
      "footnotes": [
        "Ranger 2.5.0 doesn't allow users to import policies with users that aren't available as a part of the system and fails the policy import. For more information, see Ranger Import and Export Configurations.",
        "If you're running Spark jobs, you must apply the ARU patch and relaunch the Spark applications before applying ODH 2.2.0 patch."
      ],
      "bdsReleases": [
        "3.1.1"
      ]
    },
    "ODH 2.2.1": {
      "title": "ODH 2.2.x Component Versions",
      "hadoopBase": null,
      "footnotes": [
        "Ranger 2.5.0 doesn't allow users to import policies with users that aren't available as a part of the system and fails the policy import. For more information, see Ranger Import and Export Configurations.",
        "If you're running Spark jobs, you must apply the ARU patch and relaunch the Spark applications before applying ODH 2.2.0 patch."
      ],
      "bdsReleases": [
        "3.3.0"
      ]
    },
    "ODH 2.2.2": {
      "title": "ODH 2.2.x Component Versions",
      "hadoopBase": null,
      "footnotes": [
        "Ranger 2.5.0 doesn't allow users to import policies with users that aren't available as a part of the system and fails the policy import. For more information, see Ranger Import and Export Configurations.",
        "If you're running Spark jobs, you must apply the ARU patch and relaunch the Spark applications before applying ODH 2.2.0 patch."
      ],
      "bdsReleases": [
        "3.4.0"
      ]
    },
    "ODH 2.x": {
      "title": "ODH 2.x Based on Apache Hadoop 3.3.3",
      "hadoopBase": "3.3.3",
      "footnotes": [],
      "bdsReleases": [
        "3.1.0",
        "3.0.29",
        "3.0.28",
        "3.0.27",
        "3.0.26",
        "3.0.25"
      ]
    },
    "ODH 1.x": {
      "title": "ODH 1.x Based on Apache Hadoop 3.1",
      "hadoopBase": "3.1",
      "footnotes": [],
      "bdsReleases": [
        "3.0.28",
        "3.0.27",
        "3.0.26",
        "3.0.25"
      ]
    }
  },
  "applications": {
    "Apache Ambari": {
      "ODH 2.2.2": "3.0",
      "ODH 2.2.1": "2.7.5",
      "ODH 2.2.0": "2.7.5",
      "ODH 2.x": "2.7.5",
      "ODH 1.x": "2.7.5"
    },
    "Apache Flink": {
      "ODH 2.2.2": "1.15.2",
      "ODH 2.2.1": "1.15.2",
      "ODH 2.2.0": "1.15.2",
      "ODH 2.x": "1.15.2",
      "ODH 1.x": "1.15.2"
    },
    "Apache Flume": {
      "ODH 2.2.2": "1.10.0",
      "ODH 2.2.1": "1.10.0",
      "ODH 2.2.0": "1.10.0",
      "ODH 2.x": "1.10.0",
      "ODH 1.x": "1.10.0"
    },
    "Apache Hadoop (HDFS, YARN, MR)": {
      "ODH 2.2.2": "3.4.1",
      "ODH 2.2.1": "3.4.1",
      "ODH 2.2.0": "3.4.1",
      "ODH 2.x": "3.3.3",
      "ODH 1.x": "3.1.2"
    },
    "Apache HBase": {
      "ODH 2.2.2": "2.4.13",
      "ODH 2.2.1": "2.4.13",
      "ODH 2.2.0": "2.4.13",
      "ODH 2.x": "2.4.13",
      "ODH 1.x": "2.2.6"
    },
    "Apache Hive": {
      "ODH 2.2.2": "3.1.3",
      "ODH 2.2.1": "3.1.3",
      "ODH 2.2.0": "3.1.3",
      "ODH 2.x": "3.1.3",
      "ODH 1.x": "3.1.2"
    },
    "Apache Hue": {
      "ODH 2.2.2": "4.10.0",
      "ODH 2.2.1": "4.10.0",
      "ODH 2.2.0": "4.10.0",
      "ODH 2.x": "4.10.0",
      "ODH 1.x": "4.10.0"
    },
    "Apache JupyterHub": {
      "ODH 2.2.2": "2.1.1",
      "ODH 2.2.1": "2.1.1",
      "ODH 2.2.0": "2.1.1",
      "ODH 2.x": "2.1.1",
      "ODH 1.x": "2.1.1"
    },
    "Apache Kafka": {
      "ODH 2.2.2": "3.2.0",
      "ODH 2.2.1": "3.2.0",
      "ODH 2.2.0": "3.2.0",
      "ODH 2.x": "3.2.0",
      "ODH 1.x": "3.2.0"
    },
    "Apache Livy": {
      "ODH 2.2.2": "0.7.1",
      "ODH 2.2.1": "0.7.1",
      "ODH 2.2.0": "0.7.1",
      "ODH 2.x": "0.7.1",
      "ODH 1.x": "0.7.1"
    },
    "Apache Oozie": {
      "ODH 2.2.2": "5.2.1",
      "ODH 2.2.1": "5.2.1",
      "ODH 2.2.0": "5.2.1",
      "ODH 2.x": "5.2.1",
      "ODH 1.x": "5.2.0"
    },
    "Apache Ranger": {
      "ODH 2.2.2": "2.5.0",
      "ODH 2.2.1": "2.5.0",
      "ODH 2.2.0": "2.5.0",
      "ODH 2.x": "2.3.0",
      "ODH 1.x": "2.1.0"
    },
    "Apache Spark": {
      "ODH 2.2.2": "3.5.6",
      "ODH 2.2.1": "3.5.6",
      "ODH 2.2.0": "3.2.1",
      "ODH 2.x": "3.2.1",
      "ODH 1.x": "3.0.2"
    },
    "Apache Sqoop": {
      "ODH 2.2.2": "1.4.7",
      "ODH 2.2.1": "1.4.7",
      "ODH 2.2.0": "1.4.7",
      "ODH 2.x": "1.4.7",
      "ODH 1.x": "1.4.7"
    },
    "Apache Tez": {
      "ODH 2.2.2": "0.10.2",
      "ODH 2.2.1": "0.10.2",
      "ODH 2.2.0": "0.10.2",
      "ODH 2.x": "0.10.2",
      "ODH 1.x": "0.10.0"
    },
    "Apache ZooKeeper": {
      "ODH 2.2.2": "3.8.4",
      "ODH 2.2.1": "3.8.4",
      "ODH 2.2.0": "3.8.4",
      "ODH 2.x": "3.7.1",
      "ODH 1.x": "3.5.9"
    },
    "Kerberos": {
      "ODH 2.2.2": "1.1-15",
      "ODH 2.2.1": "1.1-15",
      "ODH 2.2.0": "1.1-15",
      "ODH 2.x": "1.1-15",
      "ODH 1.x": "1.1-15"
    },
    "ODH Utilities": {
      "ODH 2.2.2": "1",
      "ODH 2.2.1": "1",
      "ODH 2.2.0": "1",
      "ODH 2.x": "1.0",
      "ODH 1.x": "1.0"
    },
    "Schema Registry": {
      "ODH 2.2.2": "1.0.0",
      "ODH 2.2.1": "1.0.0",
      "ODH 2.2.0": "1.0.0",
      "ODH 2.x": "1.0.0",
      "ODH 1.x": "1.0.0"
    },
    "Trino": {
      "ODH 2.2.2": "446",
      "ODH 2.2.1": "446",
      "ODH 2.2.0": "389",
      "ODH 2.x": "389",
      "ODH 1.x": "360"
    },
    "Default Java runtime": {
      "ODH 2.2.2": "Java 8",
      "ODH 2.2.1": "Java 8",
      "ODH 2.2.0": "Java 8",
      "ODH 2.x": null,
      "ODH 1.x": null
    },
    "Python": {
      "ODH 2.2.2": "2.7, 3.6",
      "ODH 2.2.1": "2.7, 3.6",
      "ODH 2.2.0": "2.7, 3.6",
      "ODH 2.x": null,
      "ODH 1.x": null
    },
    "Scala": {
      "ODH 2.2.2": "2.12",
      "ODH 2.2.1": "2.12",
      "ODH 2.2.0": "2.12",
      "ODH 2.x": null,
      "ODH 1.x": null
    },
    "HDFS Connector": {
      "ODH 2.2.2": "3.4.1",
      "ODH 2.2.1": "3.4.1",
      "ODH 2.2.0": "3.4.1",
      "ODH 2.x": null,
      "ODH 1.x": null
    },
    "Apache Parquet MR": {
      "ODH 2.2.2": null,
      "ODH 2.2.1": null,
      "ODH 2.2.0": null,
      "ODH 2.x": "1.10",
      "ODH 1.x": "1.10"
    },
    "InfrSolr": {
      "ODH 2.2.2": null,
      "ODH 2.2.1": null,
      "ODH 2.2.0": null,
      "ODH 2.x": "0.1.0",
      "ODH 1.x": "0.1.0"
    },
    "ORAAH": {
      "ODH 2.2.2": null,
      "ODH 2.2.1": null,
      "ODH 2.2.0": null,
      "ODH 2.x": "included",
      "ODH 1.x": "included"
    }
  },
  "bdsReleases": [
    {
      "release": "3.4.0",
      "odhVersions": [
        "ODH 2.2.2"
      ],
      "jdk": "Java 8",
      "os": "OS 2.4.0",
      "linux": "OL8.10",
      "supportStatus": "N"
    },
    {
      "release": "3.3.0",
      "odhVersions": [
        "ODH 2.2.1"
      ],
      "jdk": "JDK 1.8.0_471",
      "os": "OS 2.3.0",
      "linux": "OL8.10",
      "supportStatus": "N-1"
    },
    {
      "release": "3.1.1",
      "odhVersions": [
        "ODH 2.2.0.31"
      ],
      "jdk": "JDK 1.8.0_451",
      "os": "OS 2.2.0",
      "linux": "OL8.10",
      "supportStatus": "N-2"
    },
    {
      "release": "3.1.0",
      "odhVersions": [
        "ODH 2.1.0.22"
      ],
      "jdk": "JDK 1.8.0_431",
      "os": "OS 2.1.0",
      "linux": "OL8.10",
      "supportStatus": null
    },
    {
      "release": "3.0.29",
      "odhVersions": [
        "ODH 2.0.10.22"
      ],
      "jdk": "JDK 1.8.0_411",
      "os": "OS 1.29.0",
      "linux": "OL7.9",
      "supportStatus": null
    },
    {
      "release": "3.0.28",
      "odhVersions": [
        "ODH 2.0.9.41",
        "ODH 1.1.13.21"
      ],
      "jdk": "JDK 1.8.0_411",
      "os": "OS 1.28.0",
      "linux": "OL7.9",
      "supportStatus": null
    },
    {
      "release": "3.0.27",
      "odhVersions": [
        "ODH 2.0.8.45",
        "ODH 1.1.12.16",
        "ODH 0.9.10.6"
      ],
      "jdk": "JDK 1.8.0_411",
      "os": "OS 1.27.0",
      "linux": "OL7.9",
      "supportStatus": null
    },
    {
      "release": "3.0.26",
      "odhVersions": [
        "ODH 2.0.7.11",
        "ODH 1.1.11.7",
        "ODH 0.9.9.7"
      ],
      "jdk": "JDK 1.8.0_381",
      "os": "OS 1.26.0",
      "linux": "OL7.9",
      "supportStatus": null
    },
    {
      "release": "3.0.25",
      "odhVersions": [
        "ODH 2.0.6.5",
        "ODH 1.1.10.4",
        "ODH 0.9.8.3"
      ],
      "jdk": "JDK 1.8.0_381",
      "os": "OS 1.25.0",
      "linux": "OL7.9",
      "supportStatus": null
    }
  ]
};
