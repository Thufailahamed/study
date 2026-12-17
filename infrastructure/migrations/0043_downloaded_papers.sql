-- Downloaded past papers ingested from local downloads/ directory

CREATE TABLE IF NOT EXISTS downloaded_paper (
  id TEXT PRIMARY KEY,
  filename TEXT NOT NULL,
  relative_path TEXT NOT NULL,
  subject_id TEXT NOT NULL,
  medium TEXT NOT NULL,
  year INTEGER NOT NULL,
  kind TEXT NOT NULL,
  sha256 TEXT NOT NULL UNIQUE,
  bytes INTEGER NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

INSERT OR IGNORE INTO downloaded_paper (id, filename, relative_path, subject_id, medium, year, kind, sha256, bytes) VALUES
  ('dl-b10d426b8bfa7c32', '2019 Paper I.pdf', 'downloads/missing-papers/marking_scheme/ict/unknown/2011/2019 Paper I.pdf', 'ict', 'en', 2019, 'Marking scheme', 'b10d426b8bfa7c322ec92e10b68cac1c50dc7d2a922064b93acce866fb1b9e98', 22638630),
  ('dl-6bb4032b81af20dd', '2020 Marking Scheme.pdf', 'downloads/missing-papers/marking_scheme/ict/unknown/2011/2020 Marking Scheme.pdf', 'ict', 'en', 2020, 'Marking scheme', '6bb4032b81af20dd12164e45f3aef7e17b0359eea276da3e8884283554b3e02b', 7437944),
  ('dl-348ca18c47f2bbcf', '2020 Paper 1.pdf', 'downloads/missing-papers/marking_scheme/ict/unknown/2011/2020 Paper 1.pdf', 'ict', 'en', 2020, 'Marking scheme', '348ca18c47f2bbcfa96e0a07e8518cc8309e2b9847f6eef9364571b1cdb8d60c', 7441418),
  ('dl-7ba6ebc533831d88', '2020Paper2.pdf', 'downloads/missing-papers/marking_scheme/ict/unknown/2011/2020Paper2.pdf', 'ict', 'en', 2020, 'Marking scheme', '7ba6ebc533831d88257f5f231d0e4be20a14e11f61700364dfaa1ef4eafb447d', 7437910),
  ('dl-9d40a5982c905967', '2021-Marking-Scheme.pdf', 'downloads/missing-papers/marking_scheme/ict/unknown/2011/2021-Marking-Scheme.pdf', 'ict', 'en', 2021, 'Marking scheme', '9d40a5982c905967e5cba1c66be991b65a682a2aae86aa39b910ffae1d205097', 1412505),
  ('dl-b6e5348edfda1029', '2021-Paper1.pdf', 'downloads/missing-papers/marking_scheme/ict/unknown/2011/2021-Paper1.pdf', 'ict', 'en', 2021, 'Marking scheme', 'b6e5348edfda10294e7e584d6420b27959f5bbd7b8c946dba0ff152e40ede7d8', 1801873),
  ('dl-e069df57d19da9a6', '2021-Paper2.pdf', 'downloads/missing-papers/marking_scheme/ict/unknown/2011/2021-Paper2.pdf', 'ict', 'en', 2021, 'Marking scheme', 'e069df57d19da9a6c240283b0891213a8361b99ba6e7e8554a7b8a91661f8897', 1667848),
  ('dl-964bf3be0694b419', '2022(2023)-Paper-MarkingScheme.pdf', 'downloads/missing-papers/marking_scheme/ict/unknown/2011/2022(2023)-Paper-MarkingScheme.pdf', 'ict', 'en', 2022, 'Marking scheme', '964bf3be0694b4195cac1eab393045759b6a75bd59df8c2027fac10be8b70294', 1046895),
  ('dl-a92a4d13e6220d59', '2022(2023)-Paper1.pdf', 'downloads/missing-papers/marking_scheme/ict/unknown/2011/2022(2023)-Paper1.pdf', 'ict', 'en', 2022, 'Marking scheme', 'a92a4d13e6220d59e54ebc8894ae06eff22e34e528c72d1aaafd52310952dd18', 5325564),
  ('dl-25c95096428251e4', '2022(2023)-Paper2.pdf', 'downloads/missing-papers/marking_scheme/ict/unknown/2011/2022(2023)-Paper2.pdf', 'ict', 'en', 2022, 'Marking scheme', '25c95096428251e40013488919f693b5b9dbc4ebbc2bed12e3ea0e362fdb3de5', 10351353),
  ('dl-de756a7af433edf3', 'AL-ICT-2023-P1.pdf', 'downloads/missing-papers/marking_scheme/ict/unknown/2011/AL-ICT-2023-P1.pdf', 'ict', 'en', 2023, 'Marking scheme', 'de756a7af433edf37467accb24366d84e62cdf49540abe33848ee285d5043235', 8095730),
  ('dl-5a049ca4c0232cb3', 'AL-ICT-2023-P2.pdf', 'downloads/missing-papers/marking_scheme/ict/unknown/2011/AL-ICT-2023-P2.pdf', 'ict', 'en', 2023, 'Marking scheme', '5a049ca4c0232cb33514853b9bfa70fbf3b57015b596572712c3f865fa104476', 6693421);
