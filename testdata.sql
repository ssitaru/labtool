LOCK TABLES `LabRequest` WRITE;
INSERT INTO `LabRequest` VALUES
(2,'p1','testa','2026-12-14 08:13:15','doctor'),
(3,'p1','Test2','2026-12-15 08:49:47','doctor'),
(4,'p2','Suspicion of diabetes','2026-12-15 08:50:04','doctor'),
(5,'p2','test4','2026-12-15 09:10:22','doctor'),
(6,'p2','test6','2026-12-15 09:10:26','doctor');
UNLOCK TABLES;
COMMIT;

LOCK TABLES `LabReport` WRITE;
INSERT INTO `LabReport` VALUES
(2,'finished','2026-12-14 14:37:12','No pathogens found.',2),
(4,'in progress','2026-12-16 14:34:28','still processing...',6),
(6,'in progress','2026-12-16 14:44:41','test',3);
UNLOCK TABLES;
COMMIT;