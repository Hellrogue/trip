INSERT INTO pois (id, name, city, cover_image, tags, lng, lat, featured) VALUES
  (1, '成都火锅', '成都', 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=800&q=60', '高分餐厅,必打卡', 104.0665, 30.5723, true),
  (2, '大熊猫基地', '成都', 'https://images.unsplash.com/photo-1508672019048-805c876b67e2?auto=format&fit=crop&w=800&q=60', '亲子友好,必打卡', 104.1500, 30.7330, true),
  (3, '宽窄巷子', '成都', 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=60', '历史街区,美食', 104.0647, 30.6693, false),
  (4, '故宫', '北京', 'https://images.unsplash.com/photo-1516091877740-fde016699aba?auto=format&fit=crop&w=800&q=60', '历史文化,必打卡', 116.3970, 39.9181, false);

INSERT INTO plaza_notes (id, title, author, place, cover, poi_id) VALUES
  (1, '成都火锅必吃清单', '阿梨', '成都火锅', 'linear-gradient(135deg,#ffb07c,#ff7d5c)', 1),
  (2, '大熊猫基地半日路线', '毛球', '大熊猫基地', 'linear-gradient(135deg,#9ae6d0,#48b7a7)', 2),
  (3, '北京文化漫步', '小胡', '故宫', 'linear-gradient(135deg,#8fc4ff,#486bff)', 4);

INSERT INTO mall_items (id, type, title, description, price, save_amount) VALUES
  (1, 'city', '成都·吃行合一共享券包', '适配 2-3 天游 · 支持多人共享', '¥298', '平均节省 ¥102'),
  (2, 'city', '北京王府井轻享券包', '适配 2 天游 · 含 3 次打车', '¥198', '平均节省 ¥70'),
  (3, 'ride', '50 元打车抵扣包', '共享打车额度，适配短途骑行', '¥49', '省 ¥12'),
  (4, 'food', '成都火锅双人券', '网红店套餐 · 支持共享核销', '¥168', '省 ¥60'),
  (5, 'bundle', '机酒餐车超值合集', '多场景通用 · 行程一站式打包', '¥699', '省 ¥220');

INSERT INTO orders (id, type, status, title, meta_json, actions_json) VALUES
  (1, '酒店', 'upcoming', '成都IFS希尔顿酒店', '["2月18日 - 2月20日","一键导航","入住二维码"]', '["查看凭证","一键导航","退改申请"]'),
  (2, '餐券', 'review', '小龙坎双人火锅套餐', '["有效期至 3/20","剩余 2 张","核销码"]', '["查看凭证","再次购买"]'),
  (3, '打车', 'all', '春熙路 → 宽窄巷子', '["司机 138****8888","实时行程中","电子发票"]', '["查看行程","开发票"]');

INSERT INTO wallet (id, ride_amount, food_count) VALUES (1, 320, 6);

INSERT INTO wallet_flows (id, message) VALUES
  (1, '小胡 12:30 打车消耗 15 元'),
  (2, '毛球 14:00 核销餐券 1 张'),
  (3, '阿梨 15:20 打车消耗 22 元');

INSERT INTO trip_history (id, title, meta, stats) VALUES
  (1, '成都 3 天游', '与 小胡、阿梨、毛球 同行', '共享券包省 ¥120'),
  (2, '西安 2 天游', '与 行走的风 同行', '共享券包省 ¥80');
