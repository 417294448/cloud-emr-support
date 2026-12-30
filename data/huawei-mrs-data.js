// 本文件由 scripts/build-data.js 自动生成，请勿手动编辑。
// 数据源: huawei-mrs-application-version-info.json
window.CLOUD_DATA = window.CLOUD_DATA || {};
window.CLOUD_DATA.huawei = {
  "dataAsOf": "2026-12-30",
  "standardSupportPolicy": {
    "source": "https://support.huaweicloud.com/intl/zh-cn/productdesc-mrs/mrs_08_0005.html",
    "lifecycleSource": "https://support.huaweicloud.com/intl/zh-cn/bulletin-mrs/mrs_13_000014.html",
    "note": {
      "en": "MRS offers two cluster version types: Normal (a.b.c.d) and LTS (a.b.c-LTS.d). EOM falls 2 years after release, EOFS 1 year after EOM, and EOS 6 months after EOFS. LTS clusters support in-place upgrades across one major version; Normal clusters cannot be upgraded and must be migrated. Components cannot be upgraded individually. Versions not marked as open to all are in restricted use and must be enabled via a support ticket.",
      "zh": "MRS 提供普通版（a.b.c.d）与 LTS 版（a.b.c-LTS.d）两种集群版本。EOM 为版本发布后 2 年，EOFS 为 EOM 后 1 年，EOS 为 EOFS 后 0.5 年。LTS 版集群支持跨一个大版本的原地升级；普通版集群不支持升级，需迁移至新版本。集群内各组件不支持单独升级。未标记为全网开放的版本处于受限使用阶段，需提交工单申请开通。"
    },
    "milestones": {
      "EOM": {
        "en": "End of Marketing — the version is no longer deployed; no new clusters can be created on it.",
        "zh": "停止销售 — 停止该云服务版本的部署，现网中不再部署该版本。"
      },
      "EOFS": {
        "en": "End of Full Support — ordinary bug fixes stop; only critical issues, security fixes and upgrades are handled.",
        "zh": "停止全面支持 — 停止普通软件 BUG 修复，仅执行致命问题修复、安全类问题修复以及升级等操作。"
      },
      "EOS": {
        "en": "End of Service — the version can no longer be used; running clusters must upgrade to a newer version.",
        "zh": "停止服务 — 停止该云服务版本的使用，现网版本需要升级到新的云服务版本。"
      }
    }
  },
  "applicationDescriptions": {
    "Alluxio": {
      "en": "Alluxio, a data orchestration layer that caches data from remote storage close to compute engines to speed up access.",
      "zh": "Alluxio，一个数据编排层，将远端存储中的数据缓存到靠近计算引擎的位置以加速访问。"
    },
    "ClickHouse": {
      "en": "ClickHouse, a columnar OLAP database for fast real-time analytical queries.",
      "zh": "ClickHouse，一个列式 OLAP 数据库，适用于快速的实时分析查询。"
    },
    "DBService": {
      "en": "DBService, the internal high-availability relational database MRS uses to store metadata for Hive, Hue, Oozie and other components.",
      "zh": "DBService，MRS 集群内部使用的高可用关系型数据库，用于存储 Hive、Hue、Oozie 等组件的元数据。"
    },
    "Doris": {
      "en": "Apache Doris, an MPP-based real-time analytical database.",
      "zh": "Apache Doris，一个基于 MPP 的实时分析型数据库。"
    },
    "Flink": {
      "en": "Apache Flink, a distributed engine for stateful stream and batch data processing.",
      "zh": "Apache Flink，一套用于有状态流式与批量数据处理的分布式引擎。"
    },
    "Flume": {
      "en": "Apache Flume, a distributed system for collecting, aggregating, and moving large amounts of log data.",
      "zh": "Apache Flume，一个用于采集、聚合和移动海量日志数据的分布式系统。"
    },
    "Guardian": {
      "en": "Guardian, an MRS service that issues temporary credentials and fine-grained permission control for HDFS, Hive, Spark, HetuEngine and others to access OBS in storage-compute separation scenarios.",
      "zh": "Guardian，存算分离场景下为 HDFS、Hive、Spark、Loader、HetuEngine 等服务提供访问 OBS 临时认证凭据及细粒度权限控制的服务。"
    },
    "HBase": {
      "en": "Apache HBase, a distributed, column-oriented NoSQL database built on HDFS for real-time random read/write access.",
      "zh": "Apache HBase，构建在 HDFS 之上的分布式列式 NoSQL 数据库，支持实时随机读写访问。"
    },
    "HDFS": {
      "en": "The Hadoop Distributed File System (HDFS), the core distributed storage layer of the cluster.",
      "zh": "Hadoop 分布式文件系统（HDFS），集群的核心分布式存储层。"
    },
    "HetuEngine": {
      "en": "HetuEngine, Huawei's high-performance interactive SQL engine for cross-source and cross-domain federated queries.",
      "zh": "HetuEngine，华为自研的高性能交互式 SQL 分析引擎，支持跨源、跨域的联邦查询。"
    },
    "Hive": {
      "en": "Apache Hive, a data warehouse system providing SQL-like querying over large datasets stored in HDFS or object storage.",
      "zh": "Apache Hive，一套数据仓库系统，可对存储在 HDFS 或对象存储中的大规模数据集进行类 SQL 查询。"
    },
    "Hudi": {
      "en": "Apache Hudi (bundled with Spark in MRS), a transactional data lake framework supporting upserts, deletes and incremental processing.",
      "zh": "Apache Hudi（在 MRS 中随 Spark 一同提供），一个事务型数据湖框架，支持更新插入（upsert）、删除与增量数据处理。"
    },
    "Hue": {
      "en": "A web-based interface for browsing HDFS, running Hive queries, and managing workflows.",
      "zh": "一个基于 Web 的界面，用于浏览 HDFS、运行 Hive 查询并管理工作流。"
    },
    "Impala": {
      "en": "Apache Impala, an MPP SQL query engine for low-latency interactive analysis directly over HDFS/Hive data.",
      "zh": "Apache Impala，一个 MPP SQL 查询引擎，可直接对 HDFS/Hive 数据进行低延迟交互式分析。"
    },
    "IoTDB": {
      "en": "Apache IoTDB, a time-series database built for IoT data ingestion, storage and analysis.",
      "zh": "Apache IoTDB，一个面向物联网场景的时序数据库，用于时序数据的写入、存储与分析。"
    },
    "JobGateway": {
      "en": "JobGateway, a gateway service that provides REST APIs for submitting Spark, Flink, Hive and other big data jobs.",
      "zh": "JobGateway，大数据作业提交网关组件，提供 REST API 方式提交 Spark、Flink、Hive 等作业的能力。"
    },
    "Kafka": {
      "en": "Apache Kafka, a distributed event streaming platform for building real-time data pipelines and messaging systems.",
      "zh": "Apache Kafka，一个分布式事件流平台，用于构建实时数据管道与消息系统。"
    },
    "KafkaManager": {
      "en": "A web tool for managing and monitoring Kafka clusters.",
      "zh": "一个用于管理和监控 Kafka 集群的 Web 工具。"
    },
    "KrbServer": {
      "en": "KrbServer, the Kerberos KDC service MRS uses internally for cluster-wide security authentication.",
      "zh": "KrbServer，MRS 集群内部的 Kerberos 认证服务（KDC），为各组件提供统一的安全认证。"
    },
    "Kudu": {
      "en": "Apache Kudu, a columnar storage engine that supports fast analytics together with real-time updates.",
      "zh": "Apache Kudu，一个列式存储引擎，在支持实时更新的同时兼顾快速分析。"
    },
    "LDMS": {
      "en": "LDMS (LakeHouse Data Management Service), a management service that simplifies operating Hudi lakehouse tables through asynchronous table services, monitoring and alerting.",
      "zh": "LDMS（LakeHouse Data Management Service），LakeHouse 生态中的管理服务，通过异步表服务、监控与告警简化 Hudi 湖仓表的管理与维护。"
    },
    "LdapServer": {
      "en": "LdapServer, the LDAP directory service MRS uses internally to store users and groups for cluster authentication.",
      "zh": "LdapServer，MRS 集群内部的 LDAP 目录服务，存储集群认证所需的用户与用户组信息。"
    },
    "Loader": {
      "en": "Loader, an MRS data migration component based on Apache Sqoop for batch import/export between the cluster and relational databases or file systems.",
      "zh": "Loader，基于开源 Sqoop 的 MRS 数据迁移组件，用于在大数据集群与关系型数据库、文件系统之间批量导入导出数据。"
    },
    "MRS Manager": {
      "en": "MRS Manager (FusionInsight Manager), the unified O&M platform for installing, monitoring, configuring and alerting on MRS cluster services.",
      "zh": "MRS Manager（FusionInsight Manager），MRS 集群统一运维管理平台，负责服务的安装、监控、配置与告警管理。"
    },
    "MapReduce": {
      "en": "Hadoop MapReduce, the batch processing framework that runs on YARN.",
      "zh": "Hadoop MapReduce，运行于 YARN 之上的批处理计算框架。"
    },
    "MemArtsCC": {
      "en": "MemArtsCC, a compute-side distributed cache that accelerates access to OBS in storage-compute separation scenarios.",
      "zh": "MemArtsCC，存算分离场景下的计算侧分布式缓存，用于加速对 OBS 的数据访问。"
    },
    "MemArtsStore": {
      "en": "MemArtsStore, Huawei's highly available write-cache service, mainly used as a Remote Shuffle Service for big data applications.",
      "zh": "MemArtsStore，华为自研的高可用写缓存服务，主要用作大数据应用的 Remote Shuffle Service。"
    },
    "Oozie": {
      "en": "Apache Oozie, a workflow scheduler for coordinating and managing Hadoop jobs.",
      "zh": "Apache Oozie，一个用于协调与管理 Hadoop 作业的工作流调度器。"
    },
    "OpenTSDB": {
      "en": "OpenTSDB, a scalable time-series database built on HBase.",
      "zh": "OpenTSDB，一个构建在 HBase 之上的可扩展时序数据库。"
    },
    "Phoenix": {
      "en": "Apache Phoenix (bundled with HBase in MRS), a SQL query engine providing low-latency access to data stored in HBase.",
      "zh": "Apache Phoenix（在 MRS 中随 HBase 一同提供），一个 SQL 查询引擎，为存储在 HBase 中的数据提供低延迟访问。"
    },
    "Presto": {
      "en": "A distributed SQL query engine for fast interactive analytics across large datasets.",
      "zh": "一个分布式 SQL 查询引擎，可对大规模数据集进行快速交互式分析。"
    },
    "Ranger": {
      "en": "Apache Ranger, a centralized framework for managing data security, authorization, and auditing across the cluster.",
      "zh": "Apache Ranger，一个集中式框架，用于管理集群的数据安全、授权与审计。"
    },
    "Spark / Spark2x": {
      "en": "Apache Spark (named Spark2x in earlier MRS 3.x versions), a unified analytics engine for large-scale batch, streaming, SQL and machine learning workloads.",
      "zh": "Apache Spark（早期 MRS 3.x 版本中服务名为 Spark2x），一套统一的分析引擎，支持大规模批处理、流处理、SQL 与机器学习。"
    },
    "Sqoop": {
      "en": "Apache Sqoop, a tool for transferring bulk data between Hadoop and relational databases.",
      "zh": "Apache Sqoop，一个用于在 Hadoop 与关系型数据库之间批量传输数据的工具。"
    },
    "Storm": {
      "en": "Apache Storm, a distributed real-time stream processing system.",
      "zh": "Apache Storm，一个分布式实时流处理系统。"
    },
    "Tez": {
      "en": "Apache Tez, a data processing framework that provides a faster execution engine underneath Hive and Pig.",
      "zh": "Apache Tez，一套数据处理框架，为 Hive 和 Pig 提供更快速的执行引擎。"
    },
    "YARN": {
      "en": "Yet Another Resource Negotiator (YARN), the cluster resource management and job scheduling layer.",
      "zh": "Yet Another Resource Negotiator（YARN），集群的资源管理与作业调度层。"
    },
    "ZooKeeper": {
      "en": "Apache ZooKeeper, a distributed coordination service used for configuration, naming, and synchronization across cluster services.",
      "zh": "Apache ZooKeeper，一个分布式协调服务，用于集群各服务间的配置、命名与同步。"
    }
  },
  "releases": [
    "MRS 3.6.0-LTS.x",
    "MRS 3.5.0-LTS.x",
    "MRS 3.3.1-LTS.x",
    "MRS 3.3.0-LTS.x",
    "MRS 3.2.0-LTS.x",
    "MRS 3.1.5",
    "MRS 3.1.2-LTS.x",
    "MRS 3.1.0",
    "MRS 3.0.5",
    "MRS 1.9.x"
  ],
  "releaseInfo": {
    "MRS 3.6.0-LTS.x": {
      "catalog": "current",
      "lifecycleKeys": [
        "MRS 3.6.0-LTS",
        "MRS 3.6.0-LTS.1"
      ]
    },
    "MRS 3.5.0-LTS.x": {
      "catalog": "current",
      "lifecycleKeys": [
        "MRS 3.5.0-LTS"
      ]
    },
    "MRS 3.3.1-LTS.x": {
      "catalog": "current",
      "lifecycleKeys": [
        "MRS 3.3.1-LTS"
      ]
    },
    "MRS 3.3.0-LTS.x": {
      "catalog": "current",
      "lifecycleKeys": [
        "MRS 3.3.0-LTS"
      ]
    },
    "MRS 3.2.0-LTS.x": {
      "catalog": "current",
      "lifecycleKeys": [
        "MRS 3.2.0-LTS"
      ]
    },
    "MRS 3.1.5": {
      "catalog": "offline",
      "lifecycleKeys": [
        "MRS 3.1.5"
      ]
    },
    "MRS 3.1.2-LTS.x": {
      "catalog": "offline",
      "lifecycleKeys": [
        "MRS 3.1.2-LTS"
      ]
    },
    "MRS 3.1.0": {
      "catalog": "offline",
      "lifecycleKeys": [
        "MRS 3.1.0"
      ]
    },
    "MRS 3.0.5": {
      "catalog": "offline",
      "lifecycleKeys": [
        "MRS 3.0.x"
      ]
    },
    "MRS 1.9.x": {
      "catalog": "offline",
      "lifecycleKeys": [
        "MRS 1.9.x"
      ]
    }
  },
  "applications": {
    "ClickHouse": {
      "MRS 3.6.0-LTS.x": "24.8.4.13",
      "MRS 3.5.0-LTS.x": "23.3.2.37",
      "MRS 3.3.1-LTS.x": "23.3.2.37",
      "MRS 3.3.0-LTS.x": "23.3.2.37",
      "MRS 3.2.0-LTS.x": "22.3.2.2",
      "MRS 3.1.5": "21.3.4.25",
      "MRS 3.1.2-LTS.x": "21.3.4.25",
      "MRS 3.1.0": "21.3.4.25",
      "MRS 3.0.5": "21.3.4.25",
      "MRS 1.9.x": null
    },
    "Doris": {
      "MRS 3.6.0-LTS.x": "2.1.7",
      "MRS 3.5.0-LTS.x": "2.0.13",
      "MRS 3.3.1-LTS.x": "2.0.5",
      "MRS 3.3.0-LTS.x": "1.2.3",
      "MRS 3.2.0-LTS.x": null,
      "MRS 3.1.5": null,
      "MRS 3.1.2-LTS.x": null,
      "MRS 3.1.0": null,
      "MRS 3.0.5": null,
      "MRS 1.9.x": null
    },
    "DBService": {
      "MRS 3.6.0-LTS.x": "2.7.0",
      "MRS 3.5.0-LTS.x": "2.7.0",
      "MRS 3.3.1-LTS.x": "2.7.0",
      "MRS 3.3.0-LTS.x": "2.7.0",
      "MRS 3.2.0-LTS.x": "2.7.0",
      "MRS 3.1.5": "2.7.0",
      "MRS 3.1.2-LTS.x": "2.7.0",
      "MRS 3.1.0": "2.7.0",
      "MRS 3.0.5": "2.7.0",
      "MRS 1.9.x": "1.0.0"
    },
    "Flink": {
      "MRS 3.6.0-LTS.x": "1.20.0",
      "MRS 3.5.0-LTS.x": "1.17.1",
      "MRS 3.3.1-LTS.x": "1.17.1",
      "MRS 3.3.0-LTS.x": "1.15.0",
      "MRS 3.2.0-LTS.x": "1.15.0",
      "MRS 3.1.5": "1.12.2",
      "MRS 3.1.2-LTS.x": "1.12.2",
      "MRS 3.1.0": "1.12.0",
      "MRS 3.0.5": "1.10.0",
      "MRS 1.9.x": "1.7.0"
    },
    "Flume": {
      "MRS 3.6.0-LTS.x": "1.11.0",
      "MRS 3.5.0-LTS.x": "1.11.0",
      "MRS 3.3.1-LTS.x": "1.11.0",
      "MRS 3.3.0-LTS.x": "1.11.0",
      "MRS 3.2.0-LTS.x": "1.9.0",
      "MRS 3.1.5": "1.9.0",
      "MRS 3.1.2-LTS.x": "1.9.0",
      "MRS 3.1.0": "1.9.0",
      "MRS 3.0.5": "1.9.0",
      "MRS 1.9.x": "1.6.0"
    },
    "Guardian": {
      "MRS 3.6.0-LTS.x": "0.1.0",
      "MRS 3.5.0-LTS.x": "0.1.0",
      "MRS 3.3.1-LTS.x": "0.1.0",
      "MRS 3.3.0-LTS.x": "0.1.0",
      "MRS 3.2.0-LTS.x": null,
      "MRS 3.1.5": null,
      "MRS 3.1.2-LTS.x": null,
      "MRS 3.1.0": null,
      "MRS 3.0.5": null,
      "MRS 1.9.x": null
    },
    "HBase": {
      "MRS 3.6.0-LTS.x": "2.6.1",
      "MRS 3.5.0-LTS.x": "2.4.14",
      "MRS 3.3.1-LTS.x": "2.4.14",
      "MRS 3.3.0-LTS.x": "2.4.14",
      "MRS 3.2.0-LTS.x": "2.2.3",
      "MRS 3.1.5": "2.2.3",
      "MRS 3.1.2-LTS.x": "2.2.3",
      "MRS 3.1.0": "2.2.3",
      "MRS 3.0.5": "2.2.3",
      "MRS 1.9.x": "1.3.1"
    },
    "HDFS": {
      "MRS 3.6.0-LTS.x": "3.3.1",
      "MRS 3.5.0-LTS.x": "3.3.1",
      "MRS 3.3.1-LTS.x": "3.3.1",
      "MRS 3.3.0-LTS.x": "3.3.1",
      "MRS 3.2.0-LTS.x": "3.3.1",
      "MRS 3.1.5": "3.1.1",
      "MRS 3.1.2-LTS.x": "3.1.1",
      "MRS 3.1.0": "3.1.1",
      "MRS 3.0.5": "3.1.1",
      "MRS 1.9.x": "2.8.3"
    },
    "HetuEngine": {
      "MRS 3.6.0-LTS.x": "2.2.0",
      "MRS 3.5.0-LTS.x": "2.1.0",
      "MRS 3.3.1-LTS.x": "2.0.0",
      "MRS 3.3.0-LTS.x": "2.0.0",
      "MRS 3.2.0-LTS.x": "1.2.0",
      "MRS 3.1.5": null,
      "MRS 3.1.2-LTS.x": "1.2.0",
      "MRS 3.1.0": null,
      "MRS 3.0.5": "0.1.0",
      "MRS 1.9.x": null
    },
    "Hive": {
      "MRS 3.6.0-LTS.x": "3.1.0",
      "MRS 3.5.0-LTS.x": "3.1.0",
      "MRS 3.3.1-LTS.x": "3.1.0",
      "MRS 3.3.0-LTS.x": "3.1.0",
      "MRS 3.2.0-LTS.x": "3.1.0",
      "MRS 3.1.5": "3.1.0",
      "MRS 3.1.2-LTS.x": "3.1.0",
      "MRS 3.1.0": "3.1.0",
      "MRS 3.0.5": "3.1.0",
      "MRS 1.9.x": "2.3.3"
    },
    "Hudi": {
      "MRS 3.6.0-LTS.x": "0.15.0",
      "MRS 3.5.0-LTS.x": "0.15.0",
      "MRS 3.3.1-LTS.x": "0.11.0",
      "MRS 3.3.0-LTS.x": "0.11.0",
      "MRS 3.2.0-LTS.x": "0.11.0",
      "MRS 3.1.5": null,
      "MRS 3.1.2-LTS.x": null,
      "MRS 3.1.0": null,
      "MRS 3.0.5": null,
      "MRS 1.9.x": null
    },
    "Impala": {
      "MRS 3.6.0-LTS.x": "4.3.0",
      "MRS 3.5.0-LTS.x": "4.3.0",
      "MRS 3.3.1-LTS.x": "4.3.0",
      "MRS 3.3.0-LTS.x": null,
      "MRS 3.2.0-LTS.x": null,
      "MRS 3.1.5": "3.4.0",
      "MRS 3.1.2-LTS.x": null,
      "MRS 3.1.0": "3.4.0",
      "MRS 3.0.5": "3.4.0",
      "MRS 1.9.x": null
    },
    "IoTDB": {
      "MRS 3.6.0-LTS.x": null,
      "MRS 3.5.0-LTS.x": null,
      "MRS 3.3.1-LTS.x": null,
      "MRS 3.3.0-LTS.x": null,
      "MRS 3.2.0-LTS.x": "0.14.0",
      "MRS 3.1.5": null,
      "MRS 3.1.2-LTS.x": null,
      "MRS 3.1.0": null,
      "MRS 3.0.5": null,
      "MRS 1.9.x": null
    },
    "JobGateway": {
      "MRS 3.6.0-LTS.x": "1.0.0",
      "MRS 3.5.0-LTS.x": "1.0.0",
      "MRS 3.3.1-LTS.x": "1.0.0",
      "MRS 3.3.0-LTS.x": "1.0.0",
      "MRS 3.2.0-LTS.x": null,
      "MRS 3.1.5": null,
      "MRS 3.1.2-LTS.x": null,
      "MRS 3.1.0": null,
      "MRS 3.0.5": null,
      "MRS 1.9.x": null
    },
    "Kafka": {
      "MRS 3.6.0-LTS.x": "2.12-3.6.1",
      "MRS 3.5.0-LTS.x": "2.12-3.6.1",
      "MRS 3.3.1-LTS.x": "2.12-3.6.1",
      "MRS 3.3.0-LTS.x": "2.12-2.8.1",
      "MRS 3.2.0-LTS.x": "2.11-2.4.0",
      "MRS 3.1.5": "2.11-2.4.0",
      "MRS 3.1.2-LTS.x": "2.11-2.4.0",
      "MRS 3.1.0": "2.11-2.4.0",
      "MRS 3.0.5": "2.11-2.4.0",
      "MRS 1.9.x": "1.1.0"
    },
    "KrbServer": {
      "MRS 3.6.0-LTS.x": "1.21",
      "MRS 3.5.0-LTS.x": "1.20",
      "MRS 3.3.1-LTS.x": "1.20",
      "MRS 3.3.0-LTS.x": "1.20",
      "MRS 3.2.0-LTS.x": "1.18",
      "MRS 3.1.5": "1.18",
      "MRS 3.1.2-LTS.x": "1.18",
      "MRS 3.1.0": "1.17",
      "MRS 3.0.5": "1.17",
      "MRS 1.9.x": "1.15.2"
    },
    "Kudu": {
      "MRS 3.6.0-LTS.x": "1.17.0",
      "MRS 3.5.0-LTS.x": "1.17.0",
      "MRS 3.3.1-LTS.x": "1.17.0",
      "MRS 3.3.0-LTS.x": null,
      "MRS 3.2.0-LTS.x": null,
      "MRS 3.1.5": "1.12.1",
      "MRS 3.1.2-LTS.x": null,
      "MRS 3.1.0": "1.12.1",
      "MRS 3.0.5": "1.12.1",
      "MRS 1.9.x": null
    },
    "LdapServer": {
      "MRS 3.6.0-LTS.x": "2.7.0",
      "MRS 3.5.0-LTS.x": "2.7.0",
      "MRS 3.3.1-LTS.x": "2.7.0",
      "MRS 3.3.0-LTS.x": "2.7.0",
      "MRS 3.2.0-LTS.x": "2.7.0",
      "MRS 3.1.5": "2.7.0",
      "MRS 3.1.2-LTS.x": "2.7.0",
      "MRS 3.1.0": "2.7.0",
      "MRS 3.0.5": "2.7.0",
      "MRS 1.9.x": "1.0.0"
    },
    "LDMS": {
      "MRS 3.6.0-LTS.x": "1.0.0",
      "MRS 3.5.0-LTS.x": null,
      "MRS 3.3.1-LTS.x": null,
      "MRS 3.3.0-LTS.x": null,
      "MRS 3.2.0-LTS.x": null,
      "MRS 3.1.5": null,
      "MRS 3.1.2-LTS.x": null,
      "MRS 3.1.0": null,
      "MRS 3.0.5": null,
      "MRS 1.9.x": null
    },
    "Loader": {
      "MRS 3.6.0-LTS.x": null,
      "MRS 3.5.0-LTS.x": null,
      "MRS 3.3.1-LTS.x": null,
      "MRS 3.3.0-LTS.x": "1.99.3",
      "MRS 3.2.0-LTS.x": "1.99.3",
      "MRS 3.1.5": null,
      "MRS 3.1.2-LTS.x": "1.99.3",
      "MRS 3.1.0": null,
      "MRS 3.0.5": "1.99.3",
      "MRS 1.9.x": "2.0.0"
    },
    "MapReduce": {
      "MRS 3.6.0-LTS.x": "3.3.1",
      "MRS 3.5.0-LTS.x": "3.3.1",
      "MRS 3.3.1-LTS.x": "3.3.1",
      "MRS 3.3.0-LTS.x": "3.3.1",
      "MRS 3.2.0-LTS.x": "3.3.1",
      "MRS 3.1.5": "3.1.1",
      "MRS 3.1.2-LTS.x": "3.1.1",
      "MRS 3.1.0": "3.1.1",
      "MRS 3.0.5": "3.1.1",
      "MRS 1.9.x": "2.8.3"
    },
    "MemArtsCC": {
      "MRS 3.6.0-LTS.x": "3.22",
      "MRS 3.5.0-LTS.x": "3.22",
      "MRS 3.3.1-LTS.x": "3.22",
      "MRS 3.3.0-LTS.x": null,
      "MRS 3.2.0-LTS.x": null,
      "MRS 3.1.5": null,
      "MRS 3.1.2-LTS.x": null,
      "MRS 3.1.0": null,
      "MRS 3.0.5": null,
      "MRS 1.9.x": null
    },
    "MemArtsStore": {
      "MRS 3.6.0-LTS.x": "25.1",
      "MRS 3.5.0-LTS.x": null,
      "MRS 3.3.1-LTS.x": null,
      "MRS 3.3.0-LTS.x": null,
      "MRS 3.2.0-LTS.x": null,
      "MRS 3.1.5": null,
      "MRS 3.1.2-LTS.x": null,
      "MRS 3.1.0": null,
      "MRS 3.0.5": null,
      "MRS 1.9.x": null
    },
    "Oozie": {
      "MRS 3.6.0-LTS.x": "5.1.0",
      "MRS 3.5.0-LTS.x": "5.1.0",
      "MRS 3.3.1-LTS.x": "5.1.0",
      "MRS 3.3.0-LTS.x": "5.1.0",
      "MRS 3.2.0-LTS.x": "5.1.0",
      "MRS 3.1.5": "5.1.0",
      "MRS 3.1.2-LTS.x": "5.1.0",
      "MRS 3.1.0": "5.1.0",
      "MRS 3.0.5": "5.1.0",
      "MRS 1.9.x": null
    },
    "Presto": {
      "MRS 3.6.0-LTS.x": null,
      "MRS 3.5.0-LTS.x": null,
      "MRS 3.3.1-LTS.x": null,
      "MRS 3.3.0-LTS.x": null,
      "MRS 3.2.0-LTS.x": null,
      "MRS 3.1.5": "333",
      "MRS 3.1.2-LTS.x": null,
      "MRS 3.1.0": "333",
      "MRS 3.0.5": "333",
      "MRS 1.9.x": "0.216"
    },
    "Phoenix": {
      "MRS 3.6.0-LTS.x": "5.2.1",
      "MRS 3.5.0-LTS.x": "5.1.2",
      "MRS 3.3.1-LTS.x": "5.1.2",
      "MRS 3.3.0-LTS.x": "5.1.2",
      "MRS 3.2.0-LTS.x": "5.0.0",
      "MRS 3.1.5": "5.0.0",
      "MRS 3.1.2-LTS.x": "5.0.0",
      "MRS 3.1.0": "5.0.0",
      "MRS 3.0.5": "5.0.0",
      "MRS 1.9.x": null
    },
    "Ranger": {
      "MRS 3.6.0-LTS.x": "2.3.0",
      "MRS 3.5.0-LTS.x": "2.3.0",
      "MRS 3.3.1-LTS.x": "2.3.0",
      "MRS 3.3.0-LTS.x": "2.3.0",
      "MRS 3.2.0-LTS.x": "2.0.0",
      "MRS 3.1.5": "2.0.0",
      "MRS 3.1.2-LTS.x": "2.0.0",
      "MRS 3.1.0": "2.0.0",
      "MRS 3.0.5": "2.0.0",
      "MRS 1.9.x": "1.0.1"
    },
    "Spark / Spark2x": {
      "MRS 3.6.0-LTS.x": "3.5.6",
      "MRS 3.5.0-LTS.x": "3.3.1",
      "MRS 3.3.1-LTS.x": "3.3.1",
      "MRS 3.3.0-LTS.x": "3.3.1",
      "MRS 3.2.0-LTS.x": "3.1.1",
      "MRS 3.1.5": "3.1.1",
      "MRS 3.1.2-LTS.x": "3.1.1",
      "MRS 3.1.0": "2.4.5",
      "MRS 3.0.5": "2.4.5",
      "MRS 1.9.x": "2.2.2"
    },
    "Sqoop": {
      "MRS 3.6.0-LTS.x": "1.4.7",
      "MRS 3.5.0-LTS.x": "1.4.7",
      "MRS 3.3.1-LTS.x": "1.4.7",
      "MRS 3.3.0-LTS.x": null,
      "MRS 3.2.0-LTS.x": null,
      "MRS 3.1.5": null,
      "MRS 3.1.2-LTS.x": null,
      "MRS 3.1.0": null,
      "MRS 3.0.5": null,
      "MRS 1.9.x": null
    },
    "Tez": {
      "MRS 3.6.0-LTS.x": "0.10.2",
      "MRS 3.5.0-LTS.x": "0.10.2",
      "MRS 3.3.1-LTS.x": "0.10.2",
      "MRS 3.3.0-LTS.x": "0.10.2",
      "MRS 3.2.0-LTS.x": "0.9.2",
      "MRS 3.1.5": "0.9.2",
      "MRS 3.1.2-LTS.x": "0.9.2",
      "MRS 3.1.0": "0.9.2",
      "MRS 3.0.5": "0.9.2",
      "MRS 1.9.x": "0.9.1"
    },
    "YARN": {
      "MRS 3.6.0-LTS.x": "3.3.1",
      "MRS 3.5.0-LTS.x": "3.3.1",
      "MRS 3.3.1-LTS.x": "3.3.1",
      "MRS 3.3.0-LTS.x": "3.3.1",
      "MRS 3.2.0-LTS.x": "3.3.1",
      "MRS 3.1.5": "3.1.1",
      "MRS 3.1.2-LTS.x": "3.1.1",
      "MRS 3.1.0": "3.1.1",
      "MRS 3.0.5": "3.1.1",
      "MRS 1.9.x": "2.8.3"
    },
    "ZooKeeper": {
      "MRS 3.6.0-LTS.x": "3.8.1",
      "MRS 3.5.0-LTS.x": "3.8.1",
      "MRS 3.3.1-LTS.x": "3.8.1",
      "MRS 3.3.0-LTS.x": "3.8.1",
      "MRS 3.2.0-LTS.x": "3.6.3",
      "MRS 3.1.5": "3.6.3",
      "MRS 3.1.2-LTS.x": "3.6.3",
      "MRS 3.1.0": "3.5.6",
      "MRS 3.0.5": "3.5.6",
      "MRS 1.9.x": "3.5.1"
    },
    "MRS Manager": {
      "MRS 3.6.0-LTS.x": "8.6.0.x",
      "MRS 3.5.0-LTS.x": "8.5.0.x",
      "MRS 3.3.1-LTS.x": "8.3.1.x",
      "MRS 3.3.0-LTS.x": "8.3.0.x",
      "MRS 3.2.0-LTS.x": "8.2.0.x",
      "MRS 3.1.5": "8.1.2",
      "MRS 3.1.2-LTS.x": "8.1.2.x",
      "MRS 3.1.0": "8.1.0",
      "MRS 3.0.5": "8.0.2.x",
      "MRS 1.9.x": "1.9.2"
    },
    "Alluxio": {
      "MRS 3.6.0-LTS.x": null,
      "MRS 3.5.0-LTS.x": null,
      "MRS 3.3.1-LTS.x": null,
      "MRS 3.3.0-LTS.x": null,
      "MRS 3.2.0-LTS.x": null,
      "MRS 3.1.5": null,
      "MRS 3.1.2-LTS.x": null,
      "MRS 3.1.0": null,
      "MRS 3.0.5": "2.3.0",
      "MRS 1.9.x": null
    },
    "Hue": {
      "MRS 3.6.0-LTS.x": null,
      "MRS 3.5.0-LTS.x": null,
      "MRS 3.3.1-LTS.x": null,
      "MRS 3.3.0-LTS.x": null,
      "MRS 3.2.0-LTS.x": null,
      "MRS 3.1.5": "4.7.0",
      "MRS 3.1.2-LTS.x": "4.7.0",
      "MRS 3.1.0": "4.7.0",
      "MRS 3.0.5": "4.7.0",
      "MRS 1.9.x": "3.11.0"
    },
    "KafkaManager": {
      "MRS 3.6.0-LTS.x": null,
      "MRS 3.5.0-LTS.x": null,
      "MRS 3.3.1-LTS.x": null,
      "MRS 3.3.0-LTS.x": null,
      "MRS 3.2.0-LTS.x": null,
      "MRS 3.1.5": null,
      "MRS 3.1.2-LTS.x": null,
      "MRS 3.1.0": null,
      "MRS 3.0.5": null,
      "MRS 1.9.x": "1.3.3.1"
    },
    "OpenTSDB": {
      "MRS 3.6.0-LTS.x": null,
      "MRS 3.5.0-LTS.x": null,
      "MRS 3.3.1-LTS.x": null,
      "MRS 3.3.0-LTS.x": null,
      "MRS 3.2.0-LTS.x": null,
      "MRS 3.1.5": null,
      "MRS 3.1.2-LTS.x": null,
      "MRS 3.1.0": null,
      "MRS 3.0.5": null,
      "MRS 1.9.x": "2.3.0"
    },
    "Storm": {
      "MRS 3.6.0-LTS.x": null,
      "MRS 3.5.0-LTS.x": null,
      "MRS 3.3.1-LTS.x": null,
      "MRS 3.3.0-LTS.x": null,
      "MRS 3.2.0-LTS.x": null,
      "MRS 3.1.5": null,
      "MRS 3.1.2-LTS.x": null,
      "MRS 3.1.0": null,
      "MRS 3.0.5": "1.2.1",
      "MRS 1.9.x": "1.2.1"
    }
  },
  "lifecycle": [
    {
      "version": "MRS 1.3.x",
      "track": "Normal",
      "status": "EOS",
      "releaseDate": "2017-03-30",
      "eom": "2019-03-30",
      "eofs": "2020-03-30",
      "eos": "2020-09-30",
      "openToAll": false
    },
    {
      "version": "MRS 1.5.x",
      "track": "Normal",
      "status": "EOS",
      "releaseDate": "2017-09-30",
      "eom": "2019-09-30",
      "eofs": "2020-09-30",
      "eos": "2021-03-30",
      "openToAll": false
    },
    {
      "version": "MRS 1.6.x",
      "track": "Normal",
      "status": "EOS",
      "releaseDate": "2019-06-21",
      "eom": "2021-06-21",
      "eofs": "2022-06-21",
      "eos": "2022-12-30",
      "openToAll": false
    },
    {
      "version": "MRS 1.7.x",
      "track": "Normal",
      "status": "EOS",
      "releaseDate": "2019-12-22",
      "eom": "2021-12-22",
      "eofs": "2022-12-22",
      "eos": "2023-06-22",
      "openToAll": false
    },
    {
      "version": "MRS 1.8.x",
      "track": "Normal",
      "status": "EOS",
      "releaseDate": "2019-11-21",
      "eom": "2021-11-21",
      "eofs": "2022-11-21",
      "eos": "2023-05-21",
      "openToAll": false
    },
    {
      "version": "MRS 1.9.x",
      "track": "Normal",
      "status": "EOS",
      "releaseDate": "2020-03-08",
      "eom": "2022-03-08",
      "eofs": "2023-03-08",
      "eos": "2023-09-08",
      "openToAll": false
    },
    {
      "version": "MRS 2.0.x",
      "track": "Normal",
      "status": "EOS",
      "releaseDate": "2019-10-11",
      "eom": "2021-10-11",
      "eofs": "2022-10-11",
      "eos": "2023-04-11",
      "openToAll": false
    },
    {
      "version": "MRS 2.1.x",
      "track": "Normal",
      "status": "EOS",
      "releaseDate": "2019-11-13",
      "eom": "2021-11-13",
      "eofs": "2022-11-13",
      "eos": "2023-05-13",
      "openToAll": false
    },
    {
      "version": "FusionInsight 6.5.1",
      "track": "Normal",
      "status": "EOS",
      "releaseDate": "2020-06-30",
      "eom": "2022-06-30",
      "eofs": "2023-06-30",
      "eos": "2023-12-30",
      "openToAll": false
    },
    {
      "version": "MRS 3.0.x",
      "track": "Normal",
      "status": "EOS",
      "releaseDate": "2020-09-28",
      "eom": "2022-09-28",
      "eofs": "2023-09-28",
      "eos": "2024-03-28",
      "openToAll": false
    },
    {
      "version": "MRS 3.1.0",
      "track": "Normal",
      "status": "EOS",
      "releaseDate": "2021-05-09",
      "eom": "2023-05-09",
      "eofs": "2024-05-09",
      "eos": "2024-11-09",
      "openToAll": false
    },
    {
      "version": "MRS 3.1.1",
      "track": "Normal",
      "status": "EOS",
      "releaseDate": "2021-06-28",
      "eom": "2023-06-28",
      "eofs": "2024-06-28",
      "eos": "2024-12-28",
      "openToAll": false
    },
    {
      "version": "MRS 3.1.2",
      "track": "Normal",
      "status": "EOS",
      "releaseDate": "2022-01-27",
      "eom": "2024-01-27",
      "eofs": "2025-01-27",
      "eos": "2025-07-27",
      "openToAll": false
    },
    {
      "version": "MRS 3.1.5",
      "track": "Normal",
      "status": "EOS",
      "releaseDate": "2023-03-28",
      "eom": "2025-03-28",
      "eofs": "2026-03-28",
      "eos": "2026-09-28",
      "openToAll": false
    },
    {
      "version": "MRS 3.1.0-LTS",
      "track": "LTS",
      "status": "EOS",
      "releaseDate": "2021-03-26",
      "eom": "2023-03-26",
      "eofs": "2024-03-26",
      "eos": "2024-09-26",
      "openToAll": false
    },
    {
      "version": "MRS 3.1.1-LTS",
      "track": "LTS",
      "status": "EOS",
      "releaseDate": "2021-06-28",
      "eom": "2023-06-28",
      "eofs": "2024-06-28",
      "eos": "2024-12-28",
      "openToAll": false
    },
    {
      "version": "MRS 3.1.2-LTS",
      "track": "LTS",
      "status": "EOS",
      "releaseDate": "2022-06-02",
      "eom": "2024-06-02",
      "eofs": "2025-06-02",
      "eos": "2025-12-02",
      "openToAll": false
    },
    {
      "version": "MRS 3.1.3-LTS",
      "track": "LTS",
      "status": "EOS",
      "releaseDate": "2023-05-12",
      "eom": "2025-05-12",
      "eofs": "2026-05-12",
      "eos": "2026-11-12",
      "openToAll": false
    },
    {
      "version": "MRS 3.2.0-LTS",
      "track": "LTS",
      "status": "EOS",
      "releaseDate": "2023-04-27",
      "eom": "2025-04-27",
      "eofs": "2026-04-27",
      "eos": "2026-10-27",
      "openToAll": false
    },
    {
      "version": "MRS 3.3.0-LTS",
      "track": "LTS",
      "status": "EOFS",
      "releaseDate": "2023-10-13",
      "eom": "2025-10-13",
      "eofs": "2026-10-13",
      "eos": "2027-04-13",
      "openToAll": false
    },
    {
      "version": "MRS 3.3.1-LTS",
      "track": "LTS",
      "status": "EOM",
      "releaseDate": "2024-04-30",
      "eom": "2026-04-30",
      "eofs": "2027-04-30",
      "eos": "2027-10-30",
      "openToAll": false
    },
    {
      "version": "MRS 3.5.0-LTS",
      "track": "LTS",
      "status": "EOM",
      "releaseDate": "2024-10-30",
      "eom": "2026-10-30",
      "eofs": "2027-10-30",
      "eos": "2028-04-30",
      "openToAll": false
    },
    {
      "version": "MRS 3.6.0-LTS",
      "track": "LTS",
      "status": "Released",
      "releaseDate": "2025-10-30",
      "eom": "2027-10-30",
      "eofs": "2028-10-30",
      "eos": "2029-04-30",
      "openToAll": false
    },
    {
      "version": "MRS 3.6.0-LTS.1",
      "track": "LTS",
      "status": "Released",
      "releaseDate": "2026-05-30",
      "eom": "2028-05-30",
      "eofs": "2029-05-30",
      "eos": "2029-11-30",
      "openToAll": true
    }
  ]
};
