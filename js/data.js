
// ========================================
// 1. Wedding Configuration
// ========================================

const weddingConfig = {
    groom: "Jasper",
    bride: "Ziyi",
    anniversary: "2017 — 2027",

    // Bali time zone: UTC+8
    weddingDate: "2027-05-21T16:00:00+08:00",
    weddingEndTime: "17:00",

    year: 2027,
    month: 5,
    weddingDay: 21,

    venue: "Four Seasons Resort Bali at Jimbaran Bay",
    hotel: "AYANA 林畔酒店",

    rsvpDeadline: "2027年2月底购买机票前"
};


// ========================================
// 2. Itinerary Options
// Used by the calendar and RSVP form
// ========================================

const itineraryOptions = {
    full: {
        name: "完整度假版",
        englishName: "The Full Escape",
        duration: "5天3晚",
        dates: "2027年5月18日–22日"
    },

    short: {
        name: "精简度假版",
        englishName: "The Little Escape",
        duration: "4天2晚",
        dates: "2027年5月19日–22日"
    }
};


// ========================================
// 3. Shared Wedding Day Schedule
// ========================================

const weddingDaySchedule = {
    title: "Wedding Day · 婚礼日",
    type: "wedding",

    events: [
        {
            time: "上午",
            title: "酒店早餐及自由活动",
            detail: "在度假村休息，准备参加婚礼"
        },
        {
            time: "12:00",
            title: "午餐及女士化妆",
            detail: "女性宾客轮流化妆，由新人统一安排"
        },
        {
            time: "15:00",
            title: "前往四季酒店",
            detail: "从 AYANA 出发，统一安排车辆"
        },
        {
            time: "16:00–17:00",
            title: "海边草坪婚礼仪式",
            detail: "巴厘岛金巴兰四季酒店"
        },
        {
            time: "仪式后",
            title: "亲友合影",
            detail: "婚礼现场合影留念"
        },
        {
            time: "18:00",
            title: "婚礼晚宴",
            detail: "四季酒店"
        }
    ],

    hotel: weddingConfig.hotel,

    expenses: "住宿、正餐、婚礼晚宴、交通及女士化妆由新人承担。"
};


// ========================================
// 4. Shared Return Schedule
// Flight times are provisional
// ========================================

const departureSchedule = {
    title: "Departure · 返程",
    type: "flight",

    events: [
        {
            time: "早上",
            title: "酒店退房",
            detail: "统一安排车辆前往机场"
        },
        {
            time: "07:35",
            title: "预计抵达巴厘岛机场",
            detail: "具体集合时间待航班确认"
        },
        {
            time: "09:35",
            title: "搭乘返程航班",
            detail: "暂定航班时间"
        },
        {
            time: "16:00",
            title: "预计抵达上海浦东机场",
            detail: "办理入境手续"
        },
        {
            time: "18:00",
            title: "预计抵达上海虹桥",
            detail: "可自行衔接返程高铁"
        }
    ],

    hotel: "无住宿安排",

    expenses: "巴厘岛送机交通由新人承担。非学生宾客机票及国内交通自费。"
};


// ========================================
// 5. Wedding Itineraries
// All flight times are provisional
// ========================================

const itineraries = {

    // FULL EXPERIENCE
    // 18 May - 22 May

    full: {

        18: {
            title: "Departure · 启程",
            type: "flight",

            events: [
                {
                    time: "19:00",
                    title: "上海虹桥集合",
                    detail: "提前安排国内高铁或其他交通"
                },
                {
                    time: "22:05",
                    title: "搭乘航班前往巴厘岛",
                    detail: "暂定航班，次日抵达"
                }
            ],

            hotel: "夜间航班",

            expenses: "非学生宾客机票及国内高铁自费。学生宾客往返机票由新人承担。"
        },

        19: {
            title: "Arrival · 抵达巴厘岛",
            type: "holiday",

            events: [
                {
                    time: "07:35",
                    title: "预计抵达巴厘岛机场",
                    detail: "DPS 国际机场"
                },
                {
                    time: "10:00",
                    title: "预计完成入境手续",
                    detail: "统一安排接机"
                },
                {
                    time: "11:00",
                    title: "抵达 AYANA 林畔酒店",
                    detail: "办理入住手续或寄存行李"
                },
                {
                    time: "12:00",
                    title: "午餐",
                    detail: "餐厅待确认"
                },
                {
                    time: "下午",
                    title: "度假村自由活动",
                    detail: "休息、泳池及酒店设施"
                },
                {
                    time: "晚上",
                    title: "Rock Bar 海边小聚",
                    detail: "暂定安排"
                }
            ],

            hotel: weddingConfig.hotel,

            expenses: "机场接送、酒店住宿、正餐及 Rock Bar（暂定）由新人承担。"
        },

        20: {
            title: "Island Day · 海岛假日",
            type: "holiday",

            events: [
                {
                    time: "上午",
                    title: "酒店早餐及自由活动",
                    detail: ""
                },
                {
                    time: "下午",
                    title: "水疗 SPA 及度假村休闲",
                    detail: "具体 SPA 项目及预约时间待确认"
                },
                {
                    time: "晚上",
                    title: "亲友聚餐",
                    detail: "餐厅待确认"
                }
            ],

            hotel: weddingConfig.hotel,

            expenses: "住宿、正餐、行程内交通及水疗 SPA 由新人承担。"
        },

        21: weddingDaySchedule,

        22: departureSchedule
    },


    // ESSENTIAL EXPERIENCE
    // 19 May - 22 May

    short: {

        19: {
            title: "Departure · 启程",
            type: "flight",

            events: [
                {
                    time: "22:05",
                    title: "上海虹桥出发，前往巴厘岛",
                    detail: "暂定航班，次日抵达"
                }
            ],

            hotel: "夜间航班",

            expenses: "非学生宾客机票及国内高铁自费。学生宾客往返机票由新人承担。"
        },

        20: {
            title: "Arrival · 抵达巴厘岛",
            type: "holiday",

            events: [
                {
                    time: "07:35",
                    title: "预计抵达巴厘岛机场",
                    detail: "DPS 国际机场"
                },
                {
                    time: "10:00",
                    title: "预计完成入境手续",
                    detail: "统一安排接机"
                },
                {
                    time: "11:00",
                    title: "抵达 AYANA 林畔酒店",
                    detail: "办理入住手续或寄存行李"
                },
                {
                    time: "12:00",
                    title: "午餐",
                    detail: "餐厅待确认"
                },
                {
                    time: "下午",
                    title: "水疗 SPA 及度假村休闲",
                    detail: "具体 SPA 项目及预约时间待确认"
                },
                {
                    time: "晚上",
                    title: "亲友聚餐",
                    detail: "餐厅待确认"
                }
            ],

            hotel: weddingConfig.hotel,

            expenses: "机场接送、住宿、正餐及水疗 SPA 由新人承担。"
        },

        21: weddingDaySchedule,

        22: departureSchedule
    }
};


// ========================================
// 6. Information Page Content
// ========================================

const pageContent = {

    // TRAVEL & STAY

    travel: [
        {
            title: "Flights · 机票",
            text: "完整版于5月18日出发，精简版于5月19日出发，均于5月22日返程。具体航班号、起降时间及购票信息预计于2027年2月底确认，请等待新人通知后再购买机票。"
        },
        {
            title: "Accommodation · 住宿",
            text: "行程期间入住 AYANA 林畔酒店。完整版入住3晚（5月19日–22日），精简版入住2晚（5月20日–22日）。酒店由新人统一安排及承担，无需自行预订。"
        },
        {
            title: "Transfers · 交通",
            text: "巴厘岛行程内的机场接送及交通由新人统一安排。国内高铁及其他国内交通由宾客自行安排及承担。"
        },
        {
            title: "Be Our Guest · 新人承担",
            text: "行程期间酒店住宿、正餐、婚礼晚宴、当地交通、水疗 SPA、Rock Bar 海边小聚（暂定）、婚礼当天女性宾客化妆，以及学生宾客往返机票。"
        },
        {
            title: "Personal Expenses · 宾客自费",
            text: "非学生宾客往返机票、国内高铁及交通、纪念品、购物及其他个人消费。"
        },
        {
            title: "To Be Confirmed · 待确认费用",
            text: "落地签、旅游税及旅行保险等费用承担方式将在后续确认。"
        }
    ],


    // BEFORE YOU GO

    prepare: [
        {
            title: "RSVP · 赴约确认",
            text: "请于2027年2月底购买机票前确认是否参加婚礼及意向行程，并将赴约回执通过微信发送给新人。"
        },
        {
            title: "Passport · 护照",
            text: "尚未办理护照或需要更新护照的宾客，请于2027年2月底购买机票前办妥。建议按入境时至少剩余6个月有效期提前准备，并在出发前核实官方要求。"
        },
        {
            title: "Flight Booking · 机票预订",
            text: "预计2027年2月底统一确认航班及购买往返机票，请等待新人通知。"
        },
        {
            title: "Visa · 签证",
            text: "暂按符合资格的宾客办理落地签或电子落地签进行准备，具体入境资格、材料及费用将在出发前根据官方政策更新。"
        },
        {
            title: "ID Card · 身份证",
            text: "如需乘坐国内高铁，请携带身份证，并提前安排往返交通。"
        },
        {
            title: "Arrival Declaration · 入境申报",
            text: "入境申报、旅游税及相关要求将在出发前核实并更新。"
        },
        {
            title: "Travel Insurance · 旅行保险",
            text: "建议提前购买境外旅行保险，并确认所参加的活动在保障范围内。"
        },
        {
            title: "Travel Documents · 出行材料",
            text: "准备返程机票、酒店确认单及护照电子备份。"
        }
    ],


    // WHAT TO PACK

    packing: [
        {
            title: "Wedding Outfit · 婚礼着装",
            text: "婚礼当天的服装、鞋子及配饰。Dress Code 待确认，草坪婚礼建议避免细高跟鞋。"
        },
        {
            title: "Beach Essentials · 海岛用品",
            text: "泳衣、墨镜、遮阳帽、防晒霜、防蚊用品、凉鞋及拖鞋。"
        },
        {
            title: "Daily Clothing · 日常衣物",
            text: "轻薄透气的夏季服装、舒适的鞋子及适量换洗衣物。"
        },
        {
            title: "Medicine · 常备药品",
            text: "个人常用药、口服补液盐、创可贴及适合自己的肠胃药。"
        },
        {
            title: "Electronics · 电子设备",
            text: "转换插头、充电器、充电线及符合航空规定的充电宝。"
        },
        {
            title: "Money · 支付",
            text: "银行卡及适量印尼盾现金，用于购物及其他个人消费。"
        }
    ],


    // TRAVEL TIPS

    tips: [
        {
            title: "Food & Water · 饮食安全",
            text: "饮用瓶装水，注意食物卫生，避免饮用未经处理的自来水（如饮料中添加冰块）。"
        },
        {
            title: "Transport · 交通安全",
            text: "集体活动使用新人统一安排的交通。自由活动时建议使用正规交通服务。"
        },
        {
            title: "Ocean Safety · 海边安全",
            text: "留意海浪、离岸流及当地安全警示，不要在危险区域下水。"
        },
        {
            title: "Weather · 天气",
            text: "注意防晒及补水，并准备应对临时降雨。"
        },
        {
            title: "Emergency · 紧急联系",
            text: "新人、酒店、婚策及当地紧急联系方式将在出发前更新。"
        }
    ]
};
