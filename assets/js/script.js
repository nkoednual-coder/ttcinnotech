/* ============================================
   TTC INNOTECH ENGINEERING - Landing Page JS
   Multi-language Support & Interactions
   ============================================ */

// === TRANSLATIONS ===
const translations = {
    th: {
        // Nav
        nav_home: "หน้าแรก",
        nav_about: "เกี่ยวกับเรา",
        nav_solutions: "โซลูชัน",
        nav_services: "บริการ",
        nav_projects: "ผลงาน",
        nav_partners: "พาร์ทเนอร์",
        nav_contact: "ติดต่อ",
        // Hero
        hero_badge: "ONE STOP SOLUTION PROVIDER",
        hero_desc: "เราเชี่ยวชาญในการพัฒนาระบบอัตโนมัติ สำหรับกระบวนการผลิตในโรงงานอุตสาหกรรม ทีมวิศวกรของเรามีความสามารถในการออกแบบและพัฒนาระบบที่ตอบโจทย์ความต้องการเฉพาะของลูกค้าแต่ละรายอย่างมีประสิทธิภาพสูงสุด",
        hero_btn_services: "บริการของเรา",
        hero_btn_contact: "ติดต่อเรา",
        // About
        about_tag: "เกี่ยวกับเรา",
        about_title: "ONE STOP SOLUTION PROVIDER",
        about_subtitle: "เราเชี่ยวชาญในการพัฒนาระบบอัตโนมัติ สำหรับกระบวนการผลิตในโรงงานอุตสาหกรรม ทีมวิศวกรของเรามีความสามารถในการออกแบบและพัฒนาระบบที่ปรับแต่งให้ตรงตามความต้องการเฉพาะของลูกค้าแต่ละราย เพื่อประสิทธิภาพสูงสุด",
        stat_projects: "โครงการสำเร็จ",
        stat_clients: "ลูกค้าที่ไว้วางใจ",
        stat_engineers: "วิศวกรผู้เชี่ยวชาญ",
        stat_years: "ปีแห่งประสบการณ์",
        // Solutions
        solutions_tag: "กระบวนการทำงาน",
        solutions_title: "Design Solution",
        step1_title: "DESIGN SOLUTION",
        step1_1: "กำหนดความต้องการของลูกค้า",
        step1_2: "สำรวจพื้นที่และวิเคราะห์กระบวนการ",
        step1_3: "ออกแบบเชิงแนวคิด/จำลองกระบวนการ",
        step1_4: "ศึกษาความเป็นไปได้เบื้องต้น",
        step1_5: "เสนอราคา",
        step1_6: "กระบวนการ BOI",
        step2_title: "DETAILS ENGINEERING",
        step2_1: "ซอฟต์แวร์ออกแบบที่เหมาะสมที่สุด",
        step2_2: "การวิเคราะห์ Finite Element",
        step3_title: "PROJECT MANAGEMENT",
        step3_1: "BIM Project Management",
        step3_2: "ERP",
        step4_title: "TRAINING",
        step4_1: "การฝึกอบรม Onsite",
        step4_2: "การฝึกอบรม Online",
        step5_title: "AFTER SALE SERVICES",
        step5_1: "ระบบ Machine Monitoring",
        step5_2: "บริการ 7/24 ชั่วโมง",
        step5_3: "การจัดการอะไหล่",
        // Services
        services_tag: "บริการของเรา",
        services_title: "Our Services",
        svc1_overlay: "Automotive and EV Solutions",
        svc1_title: "Automotive and EV Solutions",
        svc1_1: "สายการประกอบชิ้นส่วนยานยนต์",
        svc1_2: "CNC Auto Load",
        svc1_3: "ระบบเชื่อมและพ่นสีอัตโนมัติ",
        svc1_4: "ระบบวัดและทดสอบอัตโนมัติ",
        svc1_5: "สายการประกอบแบตเตอรี่ EV",
        svc2_overlay: "Complete End of Lines Solution",
        svc2_title: "Complete End of Lines Solution",
        svc2_1: "สายการผลิตครบวงจร",
        svc2_2: "ระบบบรรจุภัณฑ์อัตโนมัติ",
        svc2_3: "ระบบจัดเรียงพาเลทอัตโนมัติ",
        svc2_4: "ระบบถอดจัดเรียงพาเลทอัตโนมัติ",
        svc2_5: "ระบบคัดแยกและสายพานลำเลียง",
        svc2_6: "ระบบบรรจุและเติมอัตโนมัติ",
        svc3_overlay: "Robot Application",
        svc3_title: "Robot Application",
        svc3_1: "Robot Sealing Application",
        svc3_2: "Robot Welding",
        svc3_3: "Robot Load-Unload",
        svc3_4: "Robot Tightening",
        svc3_5: "Robot Palletizing / De-palletizing",
        svc3_6: "Cobot",
        svc4_overlay: "Vision Solutions",
        svc4_title: "Vision Solutions",
        svc4_1: "ตรวจสอบคุณภาพ QC",
        svc4_2: "ตรวจสอบมิติ",
        svc4_3: "ระบบนับจำนวน",
        svc4_4: "การตรวจสอบแบบกำหนดเอง",
        // Projects
        projects_tag: "ผลงานของเรา",
        projects_title: "AUTOMATION PROJECT EXPERIENCE",
        projects_subtitle: "ทีมงานของเรามีประสบการณ์ในการพัฒนาระบบอัตโนมัติสำหรับการใช้งานในอุตสาหกรรมหลากหลายประเภท",
        proj1_title: "Production Line Automation",
        proj1_desc: "ระบบอัตโนมัติที่ออกแบบมาเพื่อปรับปรุงประสิทธิภาพการผลิตและขั้นตอนการผลิต",
        proj2_title: "Automatic Conveyor System",
        proj2_desc: "ระบบสายพานลำเลียงอัตโนมัติสำหรับการจัดการวัสดุและกระบวนการผลิต",
        proj3_title: "PLC Control System Integration",
        proj3_desc: "การผสานรวมและพัฒนาระบบควบคุม PLC สำหรับเครื่องจักรอุตสาหกรรม",
        proj4_title: "Machine Control System Upgrade",
        proj4_desc: "การอัปเกรดและปรับปรุงระบบควบคุมเครื่องจักรเพื่อเพิ่มความน่าเชื่อถือและประสิทธิภาพ",
        proj5_title: "Automation Vision Systems",
        proj5_desc: "ระบบ Machine Vision สำหรับการตรวจสอบคุณภาพ ควบคุมคุณภาพ และตรวจจับอัตโนมัติ",
        projects_quote: "เราออกแบบและติดตั้งระบบอัตโนมัติที่ช่วยปรับปรุงประสิทธิภาพการผลิต ลดเวลาหยุดเครื่อง และเพิ่มความน่าเชื่อถือในการดำเนินงาน",
        // Partners
        partners_tag: "พาร์ทเนอร์",
        partners_title: "Robot & PLC Partners",
        partners_subtitle: "เราทำงานร่วมกับแบรนด์หุ่นยนต์และ PLC ชั้นนำระดับโลก",
        partners_robots: "แบรนด์หุ่นยนต์",
        partners_plc: "แบรนด์ PLC",
        // Contact
        contact_tag: "ติดต่อเรา",
        contact_title: "GET IN TOUCH",
        contact_phone_label: "โทรศัพท์",
        contact_website_label: "เว็บไซต์",
        contact_email_label: "อีเมล",
        contact_address_label: "ที่อยู่",
        contact_address1: "307/58 Moo 3, Bowin, Sriracha, Chonburi 20230",
        contact_address2: "307/58 หมู่ที่ 3 ตำบลบ่อวิน อำเภอศรีราชา จังหวัดชลบุรี 20230",
        // Footer
        footer_desc: "One Stop Solution Provider สำหรับระบบอัตโนมัติในอุตสาหกรรม หุ่นยนต์ ระบบ PLC และโซลูชันการผลิต",
        footer_quick_links: "ลิงก์ด่วน",
        footer_services: "บริการ",
        footer_contact_us: "ติดต่อเรา"
    },
    en: {
        nav_home: "Home",
        nav_about: "About",
        nav_solutions: "Solutions",
        nav_services: "Services",
        nav_projects: "Projects",
        nav_partners: "Partners",
        nav_contact: "Contact",
        hero_badge: "ONE STOP SOLUTION PROVIDER",
        hero_desc: "We specialize in developing automation solutions for manufacturing processes in industrial factories. Our team of engineers is capable of designing and developing systems tailored to meet each customer's specific requirements with maximum efficiency.",
        hero_btn_services: "Our Services",
        hero_btn_contact: "Contact Us",
        about_tag: "About Us",
        about_title: "ONE STOP SOLUTION PROVIDER",
        about_subtitle: "We specialize in developing automation solutions for manufacturing processes in industrial factories. Our team of engineers is capable of designing and developing systems that are tailored to meet each customer's specific requirements with maximum efficiency.",
        stat_projects: "Projects Completed",
        stat_clients: "Trusted Clients",
        stat_engineers: "Expert Engineers",
        stat_years: "Years of Experience",
        solutions_tag: "Our Process",
        solutions_title: "Design Solution",
        step1_title: "DESIGN SOLUTION",
        step1_1: "Define customer need/requirement",
        step1_2: "Site survey and Process analysis",
        step1_3: "Conceptual design/Process simulation",
        step1_4: "Preliminary feasibility study",
        step1_5: "Proposal",
        step1_6: "BOI Process",
        step2_title: "DETAILS ENGINEERING",
        step2_1: "Optimized Design software",
        step2_2: "Finite element analysis",
        step3_title: "PROJECT MANAGEMENT",
        step3_1: "BIM Project Management",
        step3_2: "ERP",
        step4_title: "TRAINING",
        step4_1: "Onsite Training",
        step4_2: "Online Training",
        step5_title: "AFTER SALE SERVICES",
        step5_1: "Machine monitoring system",
        step5_2: "7/24 Hours services",
        step5_3: "Spare part management",
        services_tag: "Our Services",
        services_title: "Our Services",
        svc1_overlay: "Automotive and EV Solutions",
        svc1_title: "Automotive and EV Solutions",
        svc1_1: "Automotive Parts Assembly Line",
        svc1_2: "CNC Auto Load",
        svc1_3: "Welding & Painting Automation",
        svc1_4: "Measuring & Test Automation",
        svc1_5: "EV Battery Assembly Line",
        svc2_overlay: "Complete End of Lines Solution",
        svc2_title: "Complete End of Lines Solution",
        svc2_1: "Complete Line",
        svc2_2: "Automatic Packaging",
        svc2_3: "Automatic Palletizing",
        svc2_4: "Automatic De-palletizing",
        svc2_5: "Sorting and Conveyor System",
        svc2_6: "Automatic Packing and Filling",
        svc3_overlay: "Robot Application",
        svc3_title: "Robot Application",
        svc3_1: "Robot Sealing Application",
        svc3_2: "Robot Welding",
        svc3_3: "Robot Load-Unload",
        svc3_4: "Robot Tightening",
        svc3_5: "Robot Palletizing / De-palletizing",
        svc3_6: "Cobot",
        svc4_overlay: "Vision Solutions",
        svc4_title: "Vision Solutions",
        svc4_1: "QC Inspection",
        svc4_2: "Dimension Inspection",
        svc4_3: "Counting System",
        svc4_4: "Customized Inspection",
        projects_tag: "Our Projects",
        projects_title: "AUTOMATION PROJECT EXPERIENCE",
        projects_subtitle: "Our team has experience in developing automation solutions for a wide range of industrial applications.",
        proj1_title: "Production Line Automation",
        proj1_desc: "Automation systems designed to improve manufacturing efficiency and production flow.",
        proj2_title: "Automatic Conveyor System",
        proj2_desc: "Automated conveyor systems for material handling and production processes.",
        proj3_title: "PLC Control System Integration",
        proj3_desc: "Integration and development of PLC-based control systems for industrial machines.",
        proj4_title: "Machine Control System Upgrade",
        proj4_desc: "Upgrading and improving machine control systems to increase reliability and performance.",
        proj5_title: "Automation Vision Systems",
        proj5_desc: "Machine vision systems used for inspection, quality control, and automated detection in manufacturing processes.",
        projects_quote: "We design and implement automation systems that help improve production efficiency, reduce downtime, and increase operational reliability.",
        partners_tag: "Partners",
        partners_title: "Robot & PLC Partners",
        partners_subtitle: "We work with leading global robot and PLC brands.",
        partners_robots: "Robot Brands",
        partners_plc: "PLC Brands",
        contact_tag: "Contact Us",
        contact_title: "GET IN TOUCH",
        contact_phone_label: "Phone",
        contact_website_label: "Website",
        contact_email_label: "Email",
        contact_address_label: "Address",
        contact_address1: "307/58 Moo 3, Bowin, Sriracha, Chonburi 20230",
        contact_address2: "307/58 Moo 3, Tambon Bowin, Amphoe Sriracha, Chonburi 20230",
        footer_desc: "One Stop Solution Provider for industrial automation, robotics, PLC systems, and manufacturing solutions.",
        footer_quick_links: "Quick Links",
        footer_services: "Services",
        footer_contact_us: "Contact Us"
    },
    ja: {
        nav_home: "ホーム",
        nav_about: "会社概要",
        nav_solutions: "ソリューション",
        nav_services: "サービス",
        nav_projects: "実績",
        nav_partners: "パートナー",
        nav_contact: "お問い合わせ",
        hero_badge: "ワンストップ・ソリューション・プロバイダー",
        hero_desc: "私たちは工場の製造プロセスにおける自動化ソリューションの開発を専門としています。エンジニアチームは、各お客様の要件に合わせたシステムの設計・開発を行い、最高の効率を実現します。",
        hero_btn_services: "サービス一覧",
        hero_btn_contact: "お問い合わせ",
        about_tag: "会社概要",
        about_title: "ワンストップ・ソリューション・プロバイダー",
        about_subtitle: "私たちは工場の製造プロセスにおける自動化ソリューションの開発を専門としています。エンジニアチームが各お客様の要件に合わせたシステムを設計・開発し、最高の効率を提供します。",
        stat_projects: "完了プロジェクト",
        stat_clients: "信頼のクライアント",
        stat_engineers: "専門エンジニア",
        stat_years: "年の経験",
        solutions_tag: "プロセス",
        solutions_title: "デザインソリューション",
        step1_title: "設計ソリューション",
        step1_1: "お客様のニーズ・要件の定義",
        step1_2: "現地調査とプロセス分析",
        step1_3: "概念設計/プロセスシミュレーション",
        step1_4: "予備フィージビリティスタディ",
        step1_5: "提案書",
        step1_6: "BOIプロセス",
        step2_title: "詳細エンジニアリング",
        step2_1: "最適化設計ソフトウェア",
        step2_2: "有限要素解析",
        step3_title: "プロジェクト管理",
        step3_1: "BIMプロジェクト管理",
        step3_2: "ERP",
        step4_title: "トレーニング",
        step4_1: "オンサイトトレーニング",
        step4_2: "オンライントレーニング",
        step5_title: "アフターサービス",
        step5_1: "機械モニタリングシステム",
        step5_2: "24時間年中無休サービス",
        step5_3: "スペアパーツ管理",
        services_tag: "サービス",
        services_title: "サービス一覧",
        svc1_overlay: "自動車・EVソリューション",
        svc1_title: "自動車・EVソリューション",
        svc1_1: "自動車部品組立ライン",
        svc1_2: "CNCオートロード",
        svc1_3: "溶接・塗装自動化",
        svc1_4: "計測・検査自動化",
        svc1_5: "EVバッテリー組立ライン",
        svc2_overlay: "エンドオブライン ソリューション",
        svc2_title: "エンドオブライン ソリューション",
        svc2_1: "完全ライン",
        svc2_2: "自動包装",
        svc2_3: "自動パレタイジング",
        svc2_4: "自動デパレタイジング",
        svc2_5: "仕分け・コンベアシステム",
        svc2_6: "自動パッキング・充填",
        svc3_overlay: "ロボットアプリケーション",
        svc3_title: "ロボットアプリケーション",
        svc3_1: "ロボットシーリング",
        svc3_2: "ロボット溶接",
        svc3_3: "ロボットロード・アンロード",
        svc3_4: "ロボット締結",
        svc3_5: "ロボットパレタイジング/デパレタイジング",
        svc3_6: "協働ロボット",
        svc4_overlay: "ビジョンソリューション",
        svc4_title: "ビジョンソリューション",
        svc4_1: "品質検査",
        svc4_2: "寸法検査",
        svc4_3: "カウンティングシステム",
        svc4_4: "カスタマイズ検査",
        projects_tag: "実績",
        projects_title: "オートメーション プロジェクト実績",
        projects_subtitle: "当チームは幅広い産業用途に向けた自動化ソリューションの開発経験を持っています。",
        proj1_title: "生産ライン自動化",
        proj1_desc: "製造効率と生産フローの改善を目指した自動化システム。",
        proj2_title: "自動コンベアシステム",
        proj2_desc: "マテリアルハンドリングと生産プロセスのための自動コンベアシステム。",
        proj3_title: "PLC制御システム統合",
        proj3_desc: "産業機械向けPLCベース制御システムの統合と開発。",
        proj4_title: "機械制御システムアップグレード",
        proj4_desc: "信頼性とパフォーマンスを向上させるための機械制御システムのアップグレードと改善。",
        proj5_title: "ビジョンシステム自動化",
        proj5_desc: "検査、品質管理、製造プロセスにおける自動検出に使用されるマシンビジョンシステム。",
        projects_quote: "私たちは生産効率の改善、ダウンタイムの削減、運用信頼性の向上に貢献する自動化システムを設計・導入しています。",
        partners_tag: "パートナー",
        partners_title: "ロボット＆PLCパートナー",
        partners_subtitle: "世界をリードするロボットおよびPLCブランドと提携しています。",
        partners_robots: "ロボットブランド",
        partners_plc: "PLCブランド",
        contact_tag: "お問い合わせ",
        contact_title: "お問い合わせ",
        contact_phone_label: "電話番号",
        contact_website_label: "ウェブサイト",
        contact_email_label: "メール",
        contact_address_label: "住所",
        contact_address1: "307/58 Moo 3, Bowin, Sriracha, Chonburi 20230, Thailand",
        contact_address2: "307/58 ムー3 ボーウィン スリラチャ チョンブリー 20230",
        footer_desc: "産業オートメーション、ロボティクス、PLCシステム、製造ソリューションのワンストップ・ソリューション・プロバイダー。",
        footer_quick_links: "クイックリンク",
        footer_services: "サービス",
        footer_contact_us: "お問い合わせ"
    },
    zh: {
        nav_home: "首页",
        nav_about: "关于我们",
        nav_solutions: "解决方案",
        nav_services: "服务",
        nav_projects: "项目案例",
        nav_partners: "合作伙伴",
        nav_contact: "联系我们",
        hero_badge: "一站式解决方案提供商",
        hero_desc: "我们专注于为工业工厂的制造过程开发自动化解决方案。我们的工程师团队能够设计和开发满足每位客户特定需求的系统，实现最高效率。",
        hero_btn_services: "我们的服务",
        hero_btn_contact: "联系我们",
        about_tag: "关于我们",
        about_title: "一站式解决方案提供商",
        about_subtitle: "我们专注于为工业工厂的制造过程开发自动化解决方案。我们的工程师团队能够设计和开发量身定制的系统，满足每位客户的特定需求，实现最高效率。",
        stat_projects: "完成项目",
        stat_clients: "信赖客户",
        stat_engineers: "专家工程师",
        stat_years: "年行业经验",
        solutions_tag: "工作流程",
        solutions_title: "设计解决方案",
        step1_title: "设计方案",
        step1_1: "定义客户需求",
        step1_2: "现场调查和流程分析",
        step1_3: "概念设计/流程模拟",
        step1_4: "初步可行性研究",
        step1_5: "报价",
        step1_6: "BOI流程",
        step2_title: "详细工程",
        step2_1: "优化设计软件",
        step2_2: "有限元分析",
        step3_title: "项目管理",
        step3_1: "BIM项目管理",
        step3_2: "ERP",
        step4_title: "培训",
        step4_1: "现场培训",
        step4_2: "在线培训",
        step5_title: "售后服务",
        step5_1: "机器监控系统",
        step5_2: "7天24小时服务",
        step5_3: "备件管理",
        services_tag: "我们的服务",
        services_title: "服务项目",
        svc1_overlay: "汽车与电动车解决方案",
        svc1_title: "汽车与电动车解决方案",
        svc1_1: "汽车零部件装配线",
        svc1_2: "CNC自动上下料",
        svc1_3: "焊接与喷涂自动化",
        svc1_4: "测量与测试自动化",
        svc1_5: "电动车电池装配线",
        svc2_overlay: "完整末端包装方案",
        svc2_title: "完整末端包装方案",
        svc2_1: "整线方案",
        svc2_2: "自动包装",
        svc2_3: "自动码垛",
        svc2_4: "自动拆垛",
        svc2_5: "分拣与输送系统",
        svc2_6: "自动灌装包装",
        svc3_overlay: "机器人应用",
        svc3_title: "机器人应用",
        svc3_1: "机器人密封应用",
        svc3_2: "机器人焊接",
        svc3_3: "机器人上下料",
        svc3_4: "机器人拧紧",
        svc3_5: "机器人码垛/拆垛",
        svc3_6: "协作机器人",
        svc4_overlay: "视觉解决方案",
        svc4_title: "视觉解决方案",
        svc4_1: "品质检测",
        svc4_2: "尺寸检测",
        svc4_3: "计数系统",
        svc4_4: "定制检测方案",
        projects_tag: "项目案例",
        projects_title: "自动化项目经验",
        projects_subtitle: "我们的团队在为广泛的工业应用开发自动化解决方案方面拥有丰富经验。",
        proj1_title: "生产线自动化",
        proj1_desc: "旨在提高制造效率和生产流程的自动化系统。",
        proj2_title: "自动输送系统",
        proj2_desc: "用于物料搬运和生产过程的自动化输送系统。",
        proj3_title: "PLC控制系统集成",
        proj3_desc: "为工业设备集成和开发基于PLC的控制系统。",
        proj4_title: "机器控制系统升级",
        proj4_desc: "升级和改进机器控制系统以提高可靠性和性能。",
        proj5_title: "自动化视觉系统",
        proj5_desc: "用于制造过程中检测、质量控制和自动检测的机器视觉系统。",
        projects_quote: "我们设计和实施自动化系统，帮助提高生产效率，减少停机时间，增加运营可靠性。",
        partners_tag: "合作伙伴",
        partners_title: "机器人与PLC合作伙伴",
        partners_subtitle: "我们与全球领先的机器人和PLC品牌合作。",
        partners_robots: "机器人品牌",
        partners_plc: "PLC品牌",
        contact_tag: "联系我们",
        contact_title: "联系我们",
        contact_phone_label: "电话",
        contact_website_label: "网站",
        contact_email_label: "邮箱",
        contact_address_label: "地址",
        contact_address1: "307/58 Moo 3, Bowin, Sriracha, Chonburi 20230, Thailand",
        contact_address2: "307/58 第3村 博温 是拉差 春武里 20230 泰国",
        footer_desc: "工业自动化、机器人、PLC系统和制造解决方案的一站式供应商。",
        footer_quick_links: "快速链接",
        footer_services: "服务",
        footer_contact_us: "联系我们"
    }
};

// === LANGUAGE SWITCHER ===
let currentLang = 'th';

function setLanguage(lang) {
    currentLang = lang;
    const t = translations[lang];
    if (!t) return;

    // Update all data-i18n elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key] !== undefined) {
            el.textContent = t[key];
        }
    });

    // Update active button
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    // Update html lang
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;

    // Store preference
    localStorage.setItem('ttc-lang', lang);
}

// === NAVBAR ===
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const langSwitcher = document.querySelector('.lang-switcher');

// Scroll behavior
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    
    // Add scrolled class
    navbar.classList.toggle('scrolled', scrollY > 50);
    
    // Back to top button
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        backToTop.classList.toggle('visible', scrollY > 400);
    }
    
    lastScroll = scrollY;
});

// Hamburger menu
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('open');
    if (langSwitcher) {
        langSwitcher.classList.toggle('open');
    }
});

// Close menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('open');
        if (langSwitcher) {
            langSwitcher.classList.remove('open');
        }
    });
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    let currentSection = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute('id');
        }
    });
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
});

// === LANGUAGE BUTTONS ===
document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        setLanguage(btn.dataset.lang);
    });
});

// === COUNTER ANIMATION ===
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number[data-count]');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-count'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.ceil(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        
        updateCounter();
    });
}

// IntersectionObserver for counters
const aboutSection = document.getElementById('about');
let counterAnimated = false;
if (aboutSection) {
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !counterAnimated) {
                counterAnimated = true;
                animateCounters();
            }
        });
    }, { threshold: 0.3 });
    counterObserver.observe(aboutSection);
}

// === SCROLL ANIMATIONS ===
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.solution-step, .service-card, .project-item, .stat-card, .contact-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    
    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `opacity 0.6s ease ${index * 0.05}s, transform 0.6s ease ${index * 0.05}s`;
        observer.observe(el);
    });
}

// === BACK TO TOP ===
const backToTopBtn = document.getElementById('backToTop');
if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// === SMOOTH SCROLL FOR HERO ARROW ===
const heroScroll = document.querySelector('.hero-scroll');
if (heroScroll) {
    heroScroll.addEventListener('click', () => {
        const aboutSec = document.getElementById('about');
        if (aboutSec) {
            aboutSec.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

// === PARALLAX HERO ===
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero-bg');
    if (hero) {
        const scrollY = window.scrollY;
        hero.style.transform = `translateY(${scrollY * 0.3}px)`;
    }
});

// === INIT ===
document.addEventListener('DOMContentLoaded', () => {
    // Load saved language
    const savedLang = localStorage.getItem('ttc-lang');
    if (savedLang && translations[savedLang]) {
        setLanguage(savedLang);
    }
    
    // Start scroll animations
    initScrollAnimations();
});
