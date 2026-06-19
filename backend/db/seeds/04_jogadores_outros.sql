PRAGMA foreign_keys = ON;
-- Seeds: Jogadores das demais seleções (elencos simplificados - principais jogadores)
-- IDs: 1=México, 2=Coreia do Sul, 3=Rep Tcheca, 4=África do Sul,
--       5=Canadá, 6=Bósnia, 7=Catar, 8=Suíça,
--       9=Argentina, 10=Croácia, 11=Marrocos, 12=Equador,
--       13=EUA, 14=Austrália, 15=Paraguai, 16=Turquia,
--       17=Alemanha, 18=Japão, 19=Costa do Marfim, 20=Curaçao,
--       21=Holanda, 22=Suécia, 23=Tunísia, 24=Síria,
--       26=Nigéria, 27=Colômbia, 28=Arábia Saudita,
--       29=Espanha, 30=Uruguai, 31=Cabo Verde, 32=Costa Rica,
--       33=França, 34=Noruega, 35=Senegal, 36=Iraque,
--       37=Portugal, 38=RD Congo, 39=Bolívia, 40=Uzbequistão,
--       41=Bélgica, 42=Irã, 43=Egito, 44=Nova Zelândia,
--       45=Inglaterra, 46=Escócia, 47=Gana, 48=Panamá

-- ============================================================
-- MÉXICO (selecao_id = 1)
-- ============================================================
INSERT OR IGNORE INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao) VALUES
(1,  1, 'Guillermo Ochoa',       'Ochoa',      'GK',  'América',           39, 1),
(1, 12, 'Luis Malagón',          'Malagón',    'GK',  'América',           27, 0),
(1,  2, 'Jorge Sánchez',         'J. Sánchez', 'DEF', 'Club América',      27, 0),
(1,  3, 'Néstor Araujo',         'Araujo',     'DEF', 'Celta de Vigo',     33, 0),
(1,  4, 'Johan Vásquez',         'Vásquez',    'DEF', 'Génova',            26, 0),
(1,  5, 'Gerardo Arteaga',       'Arteaga',    'DEF', 'Getafe',            26, 0),
(1,  8, 'Edson Álvarez',         'E. Álvarez', 'MID', 'West Ham',          27, 0),
(1, 14, 'Héctor Herrera',        'H. Herrera', 'MID', 'Houston Dynamo',    34, 0),
(1, 18, 'Luis Chávez',           'L. Chávez',  'MID', 'Dinamo Moscou',     29, 0),
(1,  7, 'Hirving Lozano',        'Chucky',     'FWD', 'PSV Eindhoven',     29, 0),
(1,  9, 'Santiago Giménez',      'S. Giménez', 'FWD', 'Feyenoord',         23, 0),
(1, 11, 'Henry Martín',          'H. Martín',  'FWD', 'Club América',      32, 0),
(1, 10, 'Alexis Vega',           'A. Vega',    'FWD', 'Chivas',            28, 0);

-- ============================================================
-- COREIA DO SUL (selecao_id = 2)
-- ============================================================
INSERT OR IGNORE INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao) VALUES
(2,  1, 'Kim Seung-gyu',         'Kim S.',     'GK',  'Vissel Kobe',       36, 0),
(2, 12, 'Jo Hyeon-woo',          'Jo H.',      'GK',  'Ulsan HD',          33, 0),
(2,  2, 'Kim Moon-hwan',         'Kim M.',     'DEF', 'Jeonbuk',           30, 0),
(2,  3, 'Kim Min-jae',           'Kim MJ',     'DEF', 'Bayern München',    28, 0),
(2,  4, 'Kim Young-gwon',        'Kim YG',     'DEF', 'Gamba Osaka',       35, 0),
(2,  5, 'Lee Yong',              'Lee Y.',     'DEF', 'Jeonbuk',           37, 0),
(2,  6, 'Hwang In-beom',         'Hwang IB',   'MID', 'Feyenoord',         28, 0),
(2,  8, 'Lee Kang-in',           'Lee KI',     'MID', 'Paris SG',          23, 0),
(2, 10, 'Son Heung-min',         'Son',        'FWD', 'Tottenham',         32, 1),
(2, 11, 'Hwang Hee-chan',        'Hwang HC',   'FWD', 'Wolverhampton',     28, 0),
(2,  7, 'Cho Gue-sung',          'Cho GS',     'FWD', 'Midtjylland',       26, 0),
(2, 14, 'Jung Woo-young',        'Jung WY',    'MID', 'Al-Qadsiah',        34, 0);

-- ============================================================
-- REPÚBLICA TCHECA (selecao_id = 3)
-- ============================================================
INSERT OR IGNORE INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao) VALUES
(3,  1, 'Jiří Staněk',          'Staněk',     'GK',  'Slavia Praha',      27, 0),
(3, 12, 'Matěj Kovář',          'Kovář',      'GK',  'Bayer Leverkusen',  23, 0),
(3,  2, 'Vladimír Coufal',      'Coufal',     'DEF', 'West Ham',          32, 0),
(3,  3, 'Tomáš Holeš',          'Holeš',      'DEF', 'Slavia Praha',      30, 0),
(3,  4, 'David Zima',           'Zima',       'DEF', 'Torino',            24, 0),
(3,  5, 'Lukáš Hrádecký',       'Hrádecký',   'DEF', 'Bayer Leverkusen',  35, 0),
(3,  8, 'Tomáš Souček',         'Souček',     'MID', 'West Ham',          29, 1),
(3, 10, 'Patrik Schick',        'Schick',     'FWD', 'Bayer Leverkusen',  29, 0),
(3, 11, 'Jakub Jankto',         'Jankto',     'FWD', 'Cagliari',          28, 0),
(3,  7, 'Ondřej Lingr',         'Lingr',      'FWD', 'Feyenoord',         25, 0),
(3,  6, 'Ladislav Krejčí',      'Krejčí',     'MID', 'Sparta Praha',      23, 0),
(3,  9, 'Adam Hložek',          'Hložek',     'FWD', 'Bayer Leverkusen',  22, 0);

-- ============================================================
-- ÁFRICA DO SUL (selecao_id = 4)
-- ============================================================
INSERT OR IGNORE INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao) VALUES
(4,  1, 'Ronwen Williams',       'Williams',   'GK',  'SuperSport Utd',    31, 0),
(4, 12, 'Veli Mothwa',           'Mothwa',     'GK',  'AmaZulu',           30, 0),
(4,  2, 'Reeve Frosler',         'Frosler',    'DEF', 'Kaizer Chiefs',     27, 0),
(4,  3, 'Siyanda Xulu',          'Xulu',       'DEF', 'Marítimo',          32, 0),
(4,  4, 'Rushine De Reuck',      'De Reuck',   'DEF', 'Mamelodi Sundowns', 29, 0),
(4,  5, 'Teboho Mokoena',        'Mokoena',    'MID', 'SuperSport Utd',    27, 1),
(4,  8, 'Themba Zwane',          'Zwane',      'MID', 'Mamelodi Sundowns', 34, 0),
(4,  6, 'Ethan Brooks',          'Brooks',     'MID', 'Orlando Pirates',   25, 0),
(4,  9, 'Percy Tau',             'Tau',        'FWD', 'Al-Ahly',           30, 0),
(4, 10, 'Lyle Foster',           'Foster',     'FWD', 'Burnley',           24, 0),
(4, 11, 'Bongani Zungu',         'Zungu',      'MID', 'Mamelodi Sundowns', 31, 0),
(4,  7, 'Viral Klopper',         'Klopper',    'FWD', 'Kaizer Chiefs',     26, 0);

-- ============================================================
-- CANADÁ (selecao_id = 5)
-- ============================================================
INSERT OR IGNORE INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao) VALUES
(5,  1, 'Maxime Crépeau',        'Crépeau',    'GK',  'LA Galaxy',         30, 0),
(5, 12, 'Milan Borjan',          'Borjan',     'GK',  'Red Star Belgrade', 36, 0),
(5,  3, 'Alphonso Davies',       'A. Davies',  'DEF', 'Bayern München',    24, 1),
(5,  4, 'Steven Vitória',        'Vitória',    'DEF', 'Marítimo',          38, 0),
(5,  5, 'Kamal Miller',          'K. Miller',  'DEF', 'CF Montréal',       28, 0),
(5,  2, 'Richie Laryea',         'Laryea',     'DEF', 'Toronto FC',        30, 0),
(5,  8, 'Stephen Eustáquio',     'Eustáquio',  'MID', 'FC Porto',          27, 0),
(5,  6, 'Atiba Hutchinson',      'Hutchinson', 'MID', 'Besiktas',          40, 0),
(5, 10, 'Tajon Buchanan',        'Buchanan',   'MID', 'Club Brugge',       25, 0),
(5,  9, 'Jonathan David',        'J. David',   'FWD', 'Lille',             24, 0),
(5, 11, 'Cyle Larin',            'Larin',      'FWD', 'Club Brugge',       29, 0),
(5,  7, 'Lucas Cavallini',       'Cavallini',  'FWD', 'Vancouver Whitecaps',30, 0);

-- ============================================================
-- BÓSNIA (selecao_id = 6)
-- ============================================================
INSERT OR IGNORE INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao) VALUES
(6,  1, 'Ibrahim Šehić',         'Šehić',      'GK',  'FK Tuzla City',     36, 0),
(6, 12, 'Nermin Mujanović',      'Mujanović',  'GK',  'FK Sarajevo',       28, 0),
(6,  2, 'Anel Ahmedhodžić',      'Ahmedhodžić','DEF', 'Sheffield Utd',     26, 0),
(6,  3, 'Ermin Bičakčić',       'Bičakčić',   'DEF', 'TSG Hoffenheim',    34, 0),
(6,  4, 'Sead Kolašinac',        'Kolašinac',  'DEF', 'Atalanta',          31, 0),
(6,  5, 'Amar Dedić',           'Dedić',      'DEF', 'RB Salzburg',       23, 0),
(6,  8, 'Miralem Pjanić',        'Pjanić',     'MID', 'Sharjah FC',        34, 1),
(6,  6, 'Amer Gojak',            'Gojak',      'MID', 'FC Augsburg',       28, 0),
(6, 10, 'Edin Džeko',            'Džeko',      'FWD', 'Fenerbahçe',        38, 0),
(6, 11, 'Kenan Kodro',           'Kodro',      'FWD', 'Málaga',            30, 0),
(6,  7, 'Smail Prevljak',        'Prevljak',   'FWD', 'Sturm Graz',        29, 0),
(6,  9, 'Haris Hajradinović',    'Hajradinović','MID','Zaglebie Lubin',     26, 0);

-- ============================================================
-- CATAR (selecao_id = 7)
-- ============================================================
INSERT OR IGNORE INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao) VALUES
(7,  1, 'Meshaal Barsham',       'Barsham',    'GK',  'Al-Sadd',           26, 0),
(7, 12, 'Saad Al-Sheeb',         'Al-Sheeb',   'GK',  'Al-Sadd',           34, 0),
(7,  2, 'Pedro Miguel',          'Pedro M.',   'DEF', 'Al-Duhail',         33, 0),
(7,  3, 'Abdelkarim Hassan',     'A. Hassan',  'DEF', 'Al-Sadd',           29, 0),
(7,  4, 'Bassam Al-Rawi',        'Al-Rawi',    'DEF', 'Al-Gharafa',        28, 0),
(7,  5, 'Homam Ahmed',           'H. Ahmed',   'DEF', 'Al-Wakrah',         24, 0),
(7,  8, 'Karimi Al-Ansari',      'Al-Ansari',  'MID', 'Al-Sadd',           27, 0),
(7,  6, 'Assim Madibo',          'Madibo',     'MID', 'FC Dallas',         25, 0),
(7, 10, 'Hassan Al-Haydos',      'Al-Haydos',  'MID', 'Al-Sadd',           33, 1),
(7,  9, 'Almoez Ali',            'A. Ali',     'FWD', 'Al-Duhail',         28, 0),
(7, 11, 'Akram Afif',            'Afif',       'FWD', 'Al-Sadd',           27, 0),
(7,  7, 'Ismaeel Mohammad',      'Ismaeel',    'FWD', 'Al-Rayyan',         26, 0);

-- ============================================================
-- SUÍÇA (selecao_id = 8)
-- ============================================================
INSERT OR IGNORE INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao) VALUES
(8,  1, 'Yann Sommer',           'Sommer',     'GK',  'Inter Milão',       35, 0),
(8, 12, 'Gregor Kobel',          'Kobel',      'GK',  'Borussia Dortmund', 26, 0),
(8,  2, 'Silvan Widmer',         'Widmer',     'DEF', 'Mainz 05',          31, 0),
(8,  3, 'Manuel Akanji',         'Akanji',     'DEF', 'Manchester City',   29, 0),
(8,  4, 'Nico Elvedi',           'Elvedi',     'DEF', 'Borussia MG',       27, 0),
(8,  5, 'Ricardo Rodríguez',     'R. Rodríguez','DEF','Torino',            32, 0),
(8,  8, 'Granit Xhaka',          'Xhaka',      'MID', 'Bayer Leverkusen',  32, 1),
(8,  6, 'Remo Freuler',          'Freuler',    'MID', 'Nottingham Forest', 32, 0),
(8, 10, 'Xherdan Shaqiri',       'Shaqiri',    'MID', 'Chicago Fire',      32, 0),
(8,  9, 'Haris Seferović',       'Seferović',  'FWD', 'Galatasaray',       32, 0),
(8, 11, 'Breel Embolo',          'Embolo',     'FWD', 'AS Monaco',         27, 0),
(8,  7, 'Noah Okafor',           'Okafor',     'FWD', 'AC Milão',          24, 0);

-- ============================================================
-- ARGENTINA (selecao_id = 9)
-- ============================================================
INSERT OR IGNORE INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao) VALUES
(9,  1, 'Emiliano Martínez',     'E. Martínez','GK',  'Aston Villa',       32, 0),
(9, 12, 'Geronimo Rulli',        'Rulli',      'GK',  'Ajax',              32, 0),
(9,  2, 'Nahuel Molina',         'Molina',     'DEF', 'Atlético de Madrid',26, 0),
(9,  3, 'Nicolás Otamendi',      'Otamendi',   'DEF', 'Benfica',           36, 0),
(9,  4, 'Cristian Romero',       'C. Romero',  'DEF', 'Tottenham',         26, 0),
(9,  5, 'Marcos Acuña',          'Acuña',      'DEF', 'Sevilla',           33, 0),
(9,  7, 'Rodrigo De Paul',       'De Paul',    'MID', 'Atlético de Madrid',30, 0),
(9,  8, 'Enzo Fernández',        'E. Fernández','MID','Chelsea',           23, 0),
(9,  6, 'Leandro Paredes',       'Paredes',    'MID', 'Roma',              30, 0),
(9, 10, 'Lionel Messi',          'Messi',      'FWD', 'Inter Miami',       37, 1),
(9, 11, 'Ángel Di María',        'Di María',   'FWD', 'Benfica',           36, 0),
(9,  9, 'Julián Álvarez',        'J. Álvarez', 'FWD', 'Atlético de Madrid',24, 0),
(9, 22, 'Lautaro Martínez',      'Lautaro',    'FWD', 'Inter Milão',       27, 0);

-- ============================================================
-- CROÁCIA (selecao_id = 10)
-- ============================================================
INSERT OR IGNORE INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao) VALUES
(10,  1, 'Dominik Livaković',    'Livaković',  'GK',  'Fenerbahçe',        29, 0),
(10, 12, 'Ivica Ivušić',         'Ivušić',     'GK',  'PAOK',              30, 0),
(10,  2, 'Josip Juranović',      'Juranović',  'DEF', 'Union Berlin',      28, 0),
(10,  3, 'Joško Gvardiol',       'Gvardiol',   'DEF', 'Manchester City',   22, 0),
(10,  4, 'Dejan Lovren',         'Lovren',     'DEF', 'Zenit St. Petersburgo',35, 0),
(10,  5, 'Borna Sosa',           'Sosa',       'DEF', 'Ajax',              26, 0),
(10,  8, 'Luka Modrić',          'Modrić',     'MID', 'Real Madrid',       39, 1),
(10,  7, 'Mateo Kovačić',        'Kovačić',    'MID', 'Manchester City',   30, 0),
(10,  6, 'Marcelo Brozović',     'Brozović',   'MID', 'Al-Nassr',          32, 0),
(10, 11, 'Ivan Perišić',         'Perišić',    'FWD', 'Hajduk Split',      35, 0),
(10,  9, 'Andrej Kramarić',      'Kramarić',   'FWD', 'TSG Hoffenheim',    33, 0),
(10, 10, 'Bruno Petković',       'Petković',   'FWD', 'Dinamo Zagreb',     30, 0);

-- ============================================================
-- MARROCOS (selecao_id = 11)
-- ============================================================
INSERT OR IGNORE INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao) VALUES
(11,  1, 'Yassine Bounou',       'Bono',       'GK',  'Al-Hilal',          33, 0),
(11, 12, 'Ahmed Reda Tagnaouti', 'Tagnaouti',  'GK',  'Wydad AC',          30, 0),
(11,  2, 'Achraf Hakimi',        'Hakimi',     'DEF', 'Paris SG',          26, 1),
(11,  3, 'Nayef Aguerd',         'Aguerd',     'DEF', 'West Ham',          28, 0),
(11,  4, 'Romain Saïss',         'Saïss',      'DEF', 'Besiktas',          34, 0),
(11,  5, 'Noussair Mazraoui',    'Mazraoui',   'DEF', 'Bayern München',    26, 0),
(11,  8, 'Hakim Ziyech',         'Ziyech',     'MID', 'Galatasaray',       31, 0),
(11,  7, 'Sofiane Boufal',       'Boufal',     'MID', 'Angers',            30, 0),
(11,  6, 'Selim Amallah',        'Amallah',    'MID', 'Standard Liège',    27, 0),
(11,  9, 'Youssef En-Nesyri',    'En-Nesyri',  'FWD', 'Fenerbahçe',        27, 0),
(11, 11, 'Abderrazak Hamdallah', 'Hamdallah',  'FWD', 'Al-Ittihad',        33, 0),
(11, 10, 'Azzedine Ounahi',      'Ounahi',     'MID', 'OM Marseille',      24, 0);

-- ============================================================
-- EQUADOR (selecao_id = 12)
-- ============================================================
INSERT OR IGNORE INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao) VALUES
(12,  1, 'Hernán Galíndez',      'Galíndez',   'GK',  'Aucas',             36, 0),
(12, 12, 'Alexander Domínguez',  'A. Domínguez','GK', 'Liga de Quito',     37, 0),
(12,  2, 'Angelo Preciado',      'Preciado',   'DEF', 'Genk',              25, 0),
(12,  3, 'Piero Hincapié',       'Hincapié',   'DEF', 'Bayer Leverkusen',  22, 0),
(12,  4, 'Felix Torres',         'Torres',     'DEF', 'Santos Laguna',     26, 0),
(12,  5, 'Pervis Estupiñán',     'Estupiñán',  'DEF', 'Brighton',          26, 0),
(12,  8, 'Carlos Gruezo',        'Gruezo',     'MID', 'FC Augsburg',       29, 0),
(12,  6, 'Moisés Caicedo',       'Caicedo',    'MID', 'Chelsea',           22, 0),
(12, 10, 'Gonzalo Plata',        'Plata',      'MID', 'Al-Qadsiah',        23, 0),
(12,  9, 'Enner Valencia',       'E. Valencia','FWD', 'Fenerbahçe',        34, 1),
(12, 11, 'Michael Estrada',      'Estrada',    'FWD', 'Cruz Azul',         27, 0),
(12,  7, 'Jeremy Sarmiento',     'Sarmiento',  'FWD', 'Brighton',          22, 0);

-- ============================================================
-- EUA (selecao_id = 13)
-- ============================================================
INSERT OR IGNORE INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao) VALUES
(13,  1, 'Matt Turner',          'Turner',     'GK',  'Nottingham Forest', 30, 0),
(13, 12, 'Ethan Horvath',        'Horvath',    'GK',  'Cardiff City',      29, 0),
(13,  2, 'Sergino Dest',         'Dest',       'DEF', 'PSV Eindhoven',     24, 0),
(13,  3, 'Chris Richards',       'Richards',   'DEF', 'Crystal Palace',    24, 0),
(13,  4, 'Tim Ream',             'Ream',       'DEF', 'Fulham',            36, 0),
(13,  5, 'Antonee Robinson',     'A. Robinson','DEF', 'Fulham',            27, 0),
(13,  8, 'Weston McKennie',      'McKennie',   'MID', 'Juventus',          25, 0),
(13,  7, 'Tyler Adams',          'Adams',      'MID', 'Bournemouth',       25, 0),
(13, 14, 'Gio Reyna',            'G. Reyna',   'MID', 'Nottingham Forest', 22, 0),
(13, 10, 'Christian Pulisic',    'Pulisic',    'FWD', 'AC Milão',          26, 1),
(13, 11, 'Timothy Weah',         'Weah',       'FWD', 'Juventus',          24, 0),
(13,  9, 'Josh Sargent',         'Sargent',    'FWD', 'Norwich City',      24, 0);

-- ============================================================
-- AUSTRÁLIA (selecao_id = 14)
-- ============================================================
INSERT OR IGNORE INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao) VALUES
(14,  1, 'Mathew Ryan',          'M. Ryan',    'GK',  'Real Sociedad',     32, 0),
(14, 12, 'Danny Vukovic',        'Vukovic',    'GK',  'Lecce',             38, 0),
(14,  2, 'Nathaniel Atkinson',   'Atkinson',   'DEF', 'Melbourne City',    24, 0),
(14,  3, 'Harry Souttar',        'Souttar',    'DEF', 'Leicester City',    25, 0),
(14,  4, 'Kye Rowles',           'Rowles',     'DEF', 'Heart of Midlothian',26, 0),
(14,  5, 'Aziz Behich',          'Behich',     'DEF', 'Dundee Utd',        33, 0),
(14,  8, 'Jackson Irvine',       'Irvine',     'MID', 'FC St. Pauli',      31, 1),
(14,  7, 'Ajdin Hrustic',        'Hrustic',    'MID', 'Hellas Verona',     27, 0),
(14,  6, 'Aaron Mooy',           'Mooy',       'MID', 'Celtic',            33, 0),
(14,  9, 'Mathew Leckie',        'Leckie',     'FWD', 'Melbourne City',    33, 0),
(14, 11, 'Mitchell Duke',        'Duke',       'FWD', 'Fagiano Okayama',   33, 0),
(14, 10, 'Martin Boyle',         'Boyle',      'FWD', 'Al-Faisaly',        31, 0);

-- ============================================================
-- PARAGUAI (selecao_id = 15)
-- ============================================================
INSERT OR IGNORE INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao) VALUES
(15,  1, 'Antony Silva',         'A. Silva',   'GK',  'Olimpia',           38, 0),
(15, 12, 'Gastón Olvedo',        'Olvedo',     'GK',  'Olimpia',           28, 0),
(15,  2, 'Gustavo Gómez',        'G. Gómez',   'DEF', 'Palmeiras',         31, 1),
(15,  3, 'Fabián Balbuena',      'Balbuena',   'DEF', 'Dynamo Moscou',     32, 0),
(15,  4, 'Omar Alderete',        'Alderete',   'DEF', 'Hertha BSC',        27, 0),
(15,  5, 'Júnior Alonso',        'J. Alonso',  'DEF', 'Atletico Mineiro',  29, 0),
(15,  8, 'Miguel Almirón',       'Almirón',    'MID', 'Newcastle',         30, 0),
(15,  7, 'Ángel Romero',         'A. Romero',  'MID', 'Corinthians',       31, 0),
(15,  6, 'Richard Sánchez',      'R. Sánchez', 'MID', 'América',           28, 0),
(15,  9, 'Óscar Romero',         'O. Romero',  'FWD', 'Al-Qadsiah',        31, 0),
(15, 11, 'Antonio Sanabria',     'Sanabria',   'FWD', 'Torino',            27, 0),
(15, 10, 'Alejandro Romero',     'Kaku',       'FWD', 'Eintracht Frankfurt',26, 0);

-- ============================================================
-- TURQUIA (selecao_id = 16)
-- ============================================================
INSERT OR IGNORE INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao) VALUES
(16,  1, 'Mert Günok',           'Günok',      'GK',  'Besiktas',          35, 0),
(16, 12, 'Altay Bayındır',       'Bayındır',   'GK',  'Manchester Utd',    26, 0),
(16,  2, 'Zeki Çelik',           'Çelik',      'DEF', 'Roma',              27, 0),
(16,  3, 'Merih Demiral',        'Demiral',    'DEF', 'Al-Ahli',           26, 0),
(16,  4, 'Çağlar Söyüncü',       'Söyüncü',    'DEF', 'Atlético de Madrid',28, 0),
(16,  5, 'Ferdi Kadıoğlu',       'Kadıoğlu',   'DEF', 'Brighton',          24, 0),
(16,  8, 'Hakan Çalhanoğlu',     'Çalhanoğlu', 'MID', 'Inter Milão',       30, 1),
(16,  6, 'Kaan Ayhan',           'K. Ayhan',   'MID', 'Galatasaray',       30, 0),
(16, 10, 'Arda Güler',           'A. Güler',   'MID', 'Real Madrid',       19, 0),
(16,  9, 'Burak Yılmaz',         'B. Yılmaz',  'FWD', 'Trabzonspor',       38, 0),
(16, 11, 'Kerem Aktürkoğlu',     'Aktürkoğlu', 'FWD', 'Galatasaray',       25, 0),
(16,  7, 'Baris Alper Yilmaz',   'B.A. Yilmaz','FWD', 'Galatasaray',       24, 0);

-- ============================================================
-- ALEMANHA (selecao_id = 17)
-- ============================================================
INSERT OR IGNORE INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao) VALUES
(17,  1, 'Manuel Neuer',         'Neuer',      'GK',  'Bayern München',    38, 0),
(17, 12, 'Marc-André ter Stegen','ter Stegen',  'GK',  'FC Barcelona',      32, 0),
(17,  2, 'Benjamin Pavard',      'Pavard',     'DEF', 'Inter Milão',       28, 0),
(17,  3, 'Antonio Rüdiger',      'Rüdiger',    'DEF', 'Real Madrid',       31, 0),
(17,  4, 'Nico Schlotterbeck',   'Schlotterbeck','DEF','Borussia Dortmund',24, 0),
(17,  5, 'Alphonso Davies',      'A. Davies',  'DEF', 'Bayern München',    24, 0),
(17,  6, 'Joshua Kimmich',       'Kimmich',    'MID', 'Bayern München',    29, 1),
(17,  8, 'Leon Goretzka',        'Goretzka',   'MID', 'Bayern München',    29, 0),
(17, 10, 'Florian Wirtz',        'Wirtz',      'MID', 'Bayer Leverkusen',  21, 0),
(17, 11, 'Leroy Sané',           'Sané',       'FWD', 'Bayern München',    28, 0),
(17,  9, 'Niclas Füllkrug',      'Füllkrug',   'FWD', 'West Ham',          31, 0),
(17,  7, 'Kai Havertz',          'Havertz',    'FWD', 'Arsenal',           25, 0),
(17, 13, 'Thomas Müller',        'Müller',     'FWD', 'Bayern München',    34, 0);

-- ============================================================
-- JAPÃO (selecao_id = 18)
-- ============================================================
INSERT OR IGNORE INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao) VALUES
(18,  1, 'Shuichi Gonda',        'Gonda',      'GK',  'Shimizu S-Pulse',   35, 0),
(18, 12, 'Zion Suzuki',          'Z. Suzuki',  'GK',  'Sint-Truiden',      22, 0),
(18,  2, 'Hiroki Sakai',         'Sakai',      'DEF', 'Urawa Red Diamonds',34, 0),
(18,  3, 'Takehiro Tomiyasu',    'Tomiyasu',   'DEF', 'Arsenal',           25, 0),
(18,  4, 'Ko Itakura',           'Itakura',    'DEF', 'Borussia MG',       27, 0),
(18,  5, 'Yuto Nagatomo',        'Nagatomo',   'DEF', 'FC Tokyo',          38, 0),
(18,  8, 'Wataru Endō',          'Endō',       'MID', 'Liverpool',         31, 1),
(18,  7, 'Daichi Kamada',        'Kamada',     'MID', 'Crystal Palace',    28, 0),
(18,  6, 'Hidemasa Morita',      'Morita',     'MID', 'Sporting CP',       29, 0),
(18, 10, 'Takumi Minamino',      'Minamino',   'FWD', 'AS Monaco',         29, 0),
(18, 11, 'Kaoru Mitoma',         'Mitoma',     'FWD', 'Brighton',          27, 0),
(18,  9, 'Ayase Ueda',           'Ueda',       'FWD', 'Feyenoord',         25, 0);

-- ============================================================
-- COSTA DO MARFIM (selecao_id = 19)
-- ============================================================
INSERT OR IGNORE INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao) VALUES
(19,  1, 'Yahia Fofana',         'Y. Fofana',  'GK',  'AS Monaco',         31, 0),
(19, 12, 'Badra Ali Sangaré',    'Sangaré',    'GK',  'Issia Wazi',        30, 0),
(19,  2, 'Serge Aurier',         'Aurier',     'DEF', 'Villarreal',        31, 0),
(19,  3, 'Eric Bailly',          'Bailly',     'DEF', 'Besiktas',          30, 0),
(19,  4, 'Odilon Kossounou',     'Kossounou',  'DEF', 'Bayer Leverkusen',  23, 0),
(19,  5, 'Wilfried Singo',       'Singo',      'DEF', 'AS Monaco',         23, 0),
(19,  6, 'Ibrahim Sangaré',      'I. Sangaré', 'MID', 'Nottingham Forest', 26, 0),
(19,  8, 'Franck Kessié',        'Kessié',     'MID', 'Al-Ahli',           27, 1),
(19, 10, 'Sébastien Haller',     'Haller',     'FWD', 'Borussia Dortmund', 30, 0),
(19, 11, 'Nicolas Pépé',         'Pépé',       'FWD', 'Trabzonspor',       29, 0),
(19,  7, 'Simon Adingra',        'Adingra',    'FWD', 'Brighton',          22, 0),
(19,  9, 'Wilfried Zaha',        'Zaha',       'FWD', 'Galatasaray',       31, 0);

-- ============================================================
-- CURAÇAO (selecao_id = 20)
-- ============================================================
INSERT OR IGNORE INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao) VALUES
(20,  1, 'Eloy Room',            'Room',       'GK',  'Columbus Crew',     33, 0),
(20, 12, 'Wuilker Faríñez',      'Faríñez',    'GK',  'Lille',             27, 0),
(20,  2, 'Tyronne Ebuehi',       'Ebuehi',     'DEF', 'Venezia',           28, 0),
(20,  3, 'Jurien Gaari',         'Gaari',      'DEF', 'SC Heerenveen',     26, 0),
(20,  4, 'Cuco Martina',         'C. Martina', 'DEF', 'Feyenoord',         34, 1),
(20,  5, 'Leandro Bacuna',       'Bacuna',     'DEF', 'Cardiff City',      33, 0),
(20,  8, 'Jürgen Locadia',       'Locadia',    'MID', 'RKC Waalwijk',      30, 0),
(20,  6, 'Gevero Markiet',       'Markiet',    'MID', 'Jong AZ',           24, 0),
(20, 10, 'Charlison Benschop',   'Benschop',   'FWD', 'FC Dordrecht',      34, 0),
(20, 11, 'Quentin Already',      'Already',    'FWD', 'FC Emmen',          25, 0),
(20,  7, 'Riechedly Bazoer',     'Bazoer',     'MID', 'FC Utrecht',        28, 0),
(20,  9, 'Chedric Bazoer',       'C. Bazoer',  'FWD', 'FC Volendam',       26, 0);

-- ============================================================
-- HOLANDA (selecao_id = 21)
-- ============================================================
INSERT OR IGNORE INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao) VALUES
(21,  1, 'Bart Verbruggen',      'Verbruggen', 'GK',  'Brighton',          22, 0),
(21, 12, 'Mark Flekken',         'Flekken',    'GK',  'Brentford',         31, 0),
(21,  2, 'Denzel Dumfries',      'Dumfries',   'DEF', 'Inter Milão',       28, 0),
(21,  3, 'Virgil van Dijk',      'Van Dijk',   'DEF', 'Liverpool',         33, 1),
(21,  4, 'Stefan de Vrij',       'De Vrij',    'DEF', 'Inter Milão',       32, 0),
(21,  5, 'Nathan Aké',           'Aké',        'DEF', 'Manchester City',   29, 0),
(21,  8, 'Tijjani Reijnders',    'Reijnders',  'MID', 'AC Milão',          26, 0),
(21,  6, 'Frenkie de Jong',      'F. de Jong', 'MID', 'FC Barcelona',      27, 0),
(21, 10, 'Memphis Depay',        'Depay',      'FWD', 'Atlético de Madrid',30, 0),
(21, 11, 'Cody Gakpo',           'Gakpo',      'FWD', 'Liverpool',         25, 0),
(21,  9, 'Wout Weghorst',        'Weghorst',   'FWD', 'TSG Hoffenheim',    32, 0),
(21,  7, 'Steven Bergwijn',      'Bergwijn',   'FWD', 'Ajax',              26, 0);

-- ============================================================
-- SUÉCIA (selecao_id = 22)
-- ============================================================
INSERT OR IGNORE INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao) VALUES
(22,  1, 'Robin Olsen',          'R. Olsen',   'GK',  'Aston Villa',       34, 0),
(22, 12, 'Karl-Johan Johnsson',  'Johnsson',   'GK',  'FC Copenhagen',     34, 0),
(22,  2, 'Mikael Lustig',        'Lustig',     'DEF', 'IFK Göteborg',      37, 0),
(22,  3, 'Victor Lindelöf',      'Lindelöf',   'DEF', 'Manchester Utd',    30, 0),
(22,  4, 'Isak Jansson',         'I. Jansson', 'DEF', 'IF Elfsborg',       23, 0),
(22,  5, 'Ludwig Augustinsson',  'Augustinsson','DEF','Villarreal',         30, 0),
(22,  8, 'Dejan Kulusevski',     'Kulusevski', 'MID', 'Tottenham',         24, 0),
(22,  6, 'Albin Ekdal',          'Ekdal',      'MID', 'Djurgårdens IF',    34, 0),
(22,  7, 'Jesper Karlsson',      'J. Karlsson','MID', 'Ajax',              26, 0),
(22,  9, 'Alexander Isak',       'A. Isak',    'FWD', 'Newcastle',         25, 1),
(22, 11, 'Viktor Gyökeres',      'Gyökeres',   'FWD', 'Sporting CP',       26, 0),
(22, 10, 'Jordan Larsson',       'J. Larsson', 'FWD', 'Spartak Moscou',    27, 0);

-- ============================================================
-- TUNÍSIA (selecao_id = 23)
-- ============================================================
INSERT OR IGNORE INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao) VALUES
(23,  1, 'Aymen Dahmen',         'Dahmen',     'GK',  'Montpellier',       29, 0),
(23, 12, 'Bechir Ben Said',      'Ben Said',   'GK',  'Club Africain',     30, 0),
(23,  2, 'Mohamed Dhia Besbes',  'Besbes',     'DEF', 'Espérance SC',      27, 0),
(23,  3, 'Montassar Talbi',      'Talbi',      'DEF', 'Lorient',           25, 0),
(23,  4, 'Dylan Bronn',          'Bronn',      'DEF', 'Salernitana',       28, 0),
(23,  5, 'Ali Maaloul',          'Maaloul',    'DEF', 'Al-Ahly',           34, 0),
(23,  8, 'Youssef Msakni',       'Msakni',     'MID', 'Al-Arabi',          34, 1),
(23,  6, 'Aïssa Laïdouni',       'Laïdouni',   'MID', 'Ferencváros',       28, 0),
(23, 10, 'Hannibal Mejbri',      'Hannibal',   'MID', 'Manchester Utd',    21, 0),
(23,  9, 'Wahbi Khazri',         'Khazri',     'FWD', 'Montpellier',       33, 0),
(23, 11, 'Seifeddine Jaziri',    'Jaziri',     'FWD', 'Zamalek',           30, 0),
(23,  7, 'Naïm Sliti',           'Sliti',      'FWD', 'Dijon',             30, 0);

-- ============================================================
-- SÍRIA (selecao_id = 24)
-- ============================================================
INSERT OR IGNORE INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao) VALUES
(24,  1, 'Ibrahim Alma',         'Alma',       'GK',  'Al-Wahda',          31, 0),
(24, 12, 'Mahmoud Almawas',      'Almawas',    'GK',  'Tishreen',          28, 0),
(24,  2, 'Moayad Ajan',          'Ajan',       'DEF', 'Al-Wahda',          29, 0),
(24,  3, 'Khaled Al-Mobayed',    'Al-Mobayed', 'DEF', 'Al-Ittihad (SYR)', 30, 0),
(24,  4, 'Omar Al-Midani',       'Al-Midani',  'DEF', 'Dommartin',         26, 0),
(24,  5, 'Abdul Nasser Barakat', 'Barakat',    'DEF', 'Al-Karama',         27, 0),
(24,  8, 'Osama Omari',          'O. Omari',   'MID', 'Hatta',             31, 1),
(24,  6, 'Amro Jenyat',          'Jenyat',     'MID', 'Al-Wahda',          28, 0),
(24, 10, 'Omar Kharbin',         'Kharbin',    'MID', 'Al-Hilal',          30, 0),
(24,  9, 'Firas Al-Khatib',      'Al-Khatib',  'FWD', 'Al-Karama',         40, 0),
(24, 11, 'Mahmoud Al-Mawas',     'M. Al-Mawas','FWD', 'Al-Wahda',          26, 0),
(24,  7, 'Tamer Haj Mohamad',    'Haj Mohamad','FWD', 'Swansea City',      32, 0);

-- ============================================================
-- NIGÉRIA (selecao_id = 26)
-- ============================================================
INSERT OR IGNORE INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao) VALUES
(26,  1, 'Stanley Nwabali',      'Nwabali',    'GK',  'Chippa United',     27, 0),
(26, 12, 'Francis Uzoho',        'Uzoho',      'GK',  'Omonia',            26, 0),
(26,  2, 'Ola Aina',             'Aina',       'DEF', 'Nottingham Forest', 28, 0),
(26,  3, 'William Troost-Ekong', 'Troost-Ekong','DEF','Watford',           30, 1),
(26,  4, 'Calvin Bassey',        'Bassey',     'DEF', 'Fulham',            24, 0),
(26,  5, 'Zaidu Sanusi',         'Sanusi',     'DEF', 'FC Porto',          26, 0),
(26,  8, 'Alex Iwobi',           'Iwobi',      'MID', 'Fulham',            28, 0),
(26,  6, 'Frank Onyeka',         'Onyeka',     'MID', 'Brentford',         26, 0),
(26,  7, 'Samuel Chukwueze',     'Chukwueze',  'MID', 'AC Milão',          25, 0),
(26,  9, 'Victor Osimhen',       'Osimhen',    'FWD', 'Galatasaray',       25, 0),
(26, 11, 'Taiwo Awoniyi',        'Awoniyi',    'FWD', 'Nottingham Forest', 27, 0),
(26, 10, 'Ademola Lookman',      'Lookman',    'FWD', 'Atalanta',          26, 0);

-- ============================================================
-- COLÔMBIA (selecao_id = 27)
-- ============================================================
INSERT OR IGNORE INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao) VALUES
(27,  1, 'Camilo Vargas',        'C. Vargas',  'GK',  'Atlas',             34, 0),
(27, 12, 'David Ospina',         'Ospina',     'GK',  'Al-Qadsiah',        36, 0),
(27,  2, 'Santiago Arias',       'S. Arias',   'DEF', 'Girona',            32, 0),
(27,  3, 'Davinson Sánchez',     'D. Sánchez', 'DEF', 'Galatasaray',       27, 0),
(27,  4, 'Jhon Lucumí',          'Lucumí',     'DEF', 'Bologna',           26, 0),
(27,  5, 'Johan Mojica',         'Mojica',     'DEF', 'Girona',            32, 0),
(27,  8, 'James Rodríguez',      'James',      'MID', 'Rayo Vallecano',    33, 0),
(27,  6, 'Wilmar Barrios',       'Barrios',    'MID', 'Zenit',             30, 0),
(27, 10, 'Juan Cuadrado',        'Cuadrado',   'MID', 'Inter Milão',       36, 1),
(27,  9, 'Radamel Falcao',       'Falcao',     'FWD', 'Rayo Vallecano',    38, 0),
(27, 11, 'Luis Díaz',            'L. Díaz',    'FWD', 'Liverpool',         27, 0),
(27,  7, 'Jhon Córdoba',         'Córdoba',    'FWD', 'Krasnodar',         30, 0);

-- ============================================================
-- ARÁBIA SAUDITA (selecao_id = 28)
-- ============================================================
INSERT OR IGNORE INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao) VALUES
(28,  1, 'Mohammed Al-Owais',    'Al-Owais',   'GK',  'Al-Hilal',          33, 0),
(28, 12, 'Nawaf Al-Aqidi',       'Al-Aqidi',   'GK',  'Al-Qadsiah',        29, 0),
(28,  2, 'Sultan Al-Ghannam',    'Al-Ghannam', 'DEF', 'Al-Hilal',          27, 0),
(28,  3, 'Ali Al-Bulaihi',       'Al-Bulaihi', 'DEF', 'Al-Hilal',          33, 0),
(28,  4, 'Abdulelah Al-Amri',    'Al-Amri',    'DEF', 'Al-Nassr',          26, 0),
(28,  5, 'Mohammed Al-Breik',    'Al-Breik',   'DEF', 'Al-Hilal',          28, 0),
(28,  8, 'Mohamed Kanno',        'Kanno',      'MID', 'Al-Hilal',          28, 1),
(28,  6, 'Sami Al-Najei',        'Al-Najei',   'MID', 'Al-Wehda',          27, 0),
(28, 10, 'Salem Al-Dawsari',     'Al-Dawsari', 'MID', 'Al-Hilal',          32, 0),
(28,  9, 'Firas Al-Buraikan',    'Al-Buraikan','FWD', 'Al-Fateh',          24, 0),
(28, 11, 'Abdullah Radif',       'Radif',      'FWD', 'Al-Shabab',         27, 0),
(28,  7, 'Hattan Bahebri',       'Bahebri',    'FWD', 'Al-Shabab',         29, 0);

-- ============================================================
-- ESPANHA (selecao_id = 29)
-- ============================================================
INSERT OR IGNORE INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao) VALUES
(29,  1, 'David Raya',           'Raya',       'GK',  'Arsenal',           29, 0),
(29, 12, 'Unai Simón',           'U. Simón',   'GK',  'Athletic Bilbao',   27, 0),
(29,  2, 'Dani Carvajal',        'Carvajal',   'DEF', 'Real Madrid',       32, 0),
(29,  3, 'Aymeric Laporte',      'Laporte',    'DEF', 'Al-Nassr',          30, 0),
(29,  4, 'Robin Le Normand',     'Le Normand', 'DEF', 'Atlético de Madrid',27, 0),
(29,  5, 'Marc Cucurella',       'Cucurella',  'DEF', 'Chelsea',           26, 0),
(29,  8, 'Pedri',                'Pedri',      'MID', 'FC Barcelona',      22, 0),
(29,  6, 'Rodri',                'Rodri',      'MID', 'Manchester City',   28, 1),
(29,  7, 'Fabián Ruiz',          'F. Ruiz',    'MID', 'Paris SG',          28, 0),
(29, 11, 'Lamine Yamal',         'L. Yamal',   'FWD', 'FC Barcelona',      17, 0),
(29,  9, 'Álvaro Morata',        'Morata',     'FWD', 'AC Milão',          32, 0),
(29, 10, 'Dani Olmo',            'D. Olmo',    'FWD', 'FC Barcelona',      26, 0),
(29, 17, 'Nico Williams',        'N. Williams','FWD', 'Athletic Bilbao',   22, 0);

-- ============================================================
-- URUGUAI (selecao_id = 30)
-- ============================================================
INSERT OR IGNORE INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao) VALUES
(30,  1, 'Sergio Rochet',        'Rochet',     'GK',  'Nacional',          30, 0),
(30, 12, 'Fernando Muslera',     'Muslera',    'GK',  'Galatasaray',       38, 0),
(30,  2, 'Guillermo Varela',     'Varela',     'DEF', 'Flamengo',          31, 0),
(30,  3, 'Ronald Araujo',        'R. Araujo',  'DEF', 'FC Barcelona',      25, 0),
(30,  4, 'José María Giménez',   'J. Giménez', 'DEF', 'Atlético de Madrid',29, 0),
(30,  5, 'Mathías Olivera',      'Olivera',    'DEF', 'Napoli',            26, 0),
(30,  8, 'Federico Valverde',    'Valverde',   'MID', 'Real Madrid',       26, 0),
(30,  6, 'Lucas Torreira',       'Torreira',   'MID', 'Galatasaray',       28, 0),
(30, 10, 'Giorgian De Arrascaeta','De Arrascaeta','MID','Flamengo',        30, 1),
(30,  9, 'Darwin Núñez',         'D. Núñez',   'FWD', 'Liverpool',         25, 0),
(30, 11, 'Luis Suárez',          'Suárez',     'FWD', 'Inter Miami',       37, 0),
(30,  7, 'Facundo Pellistri',    'Pellistri',  'FWD', 'Manchester Utd',    22, 0);

-- ============================================================
-- CABO VERDE (selecao_id = 31)
-- ============================================================
INSERT OR IGNORE INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao) VALUES
(31,  1, 'Vozinha',              'Vozinha',    'GK',  'FC Vizela',         33, 0),
(31, 12, 'Henrique Pereira',     'H. Pereira', 'GK',  'SC Braga B',        26, 0),
(31,  2, 'Roberto Lopes',        'R. Lopes',   'DEF', 'Shamrock Rovers',   30, 0),
(31,  3, 'Stopira',              'Stopira',    'DEF', 'Ferencváros',       35, 0),
(31,  4, 'Zé Lús',               'Zé Lús',     'DEF', 'CD Aves',           29, 0),
(31,  5, 'Diney',                'Diney',      'DEF', 'CF Moseense',       28, 0),
(31,  8, 'Ryan Mendes',          'R. Mendes',  'MID', 'Al-Ittihad Kalba',  33, 0),
(31,  6, 'Garry Rodrigues',      'G. Rodrigues','MID','Sivasspor',         31, 1),
(31, 10, 'Nuno Borges',          'N. Borges',  'MID', 'Famalicão',         24, 0),
(31,  9, 'Hélio',                'Hélio',      'FWD', 'FC Arouca',         29, 0),
(31, 11, 'Jamiro Monteiro',      'J. Monteiro','FWD', 'CD Aves',           31, 0),
(31,  7, 'Jovane Cabral',        'Jovane',     'FWD', 'Sporting CP',       27, 0);

-- ============================================================
-- COSTA RICA (selecao_id = 32)
-- ============================================================
INSERT OR IGNORE INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao) VALUES
(32,  1, 'Keylor Navas',         'Navas',      'GK',  'Newell''s Old Boys',37, 0),
(32, 12, 'Patrick Sequeira',     'Sequeira',   'GK',  'Ludogorets',        29, 0),
(32,  2, 'Serge Erick Reyes',    'Reyes',      'DEF', 'Saprissa',          27, 0),
(32,  3, 'Bryan Ruiz',           'B. Ruiz',    'DEF', 'Alajuelense',       38, 0),
(32,  4, 'Kendall Waston',       'Waston',     'DEF', 'Vancouver Whitecaps',36, 0),
(32,  5, 'Óscar Duarte',         'O. Duarte',  'DEF', 'Ekranas',           35, 0),
(32,  8, 'Celso Borges',         'C. Borges',  'MID', 'Alajuelense',       36, 1),
(32,  6, 'Yeltsin Tejeda',       'Tejeda',     'MID', 'Saprissa',          31, 0),
(32, 10, 'Jewison Bennette',     'Bennette',   'MID', 'Sunderland',        20, 0),
(32,  9, 'Joel Campbell',        'Campbell',   'FWD', 'Alajuelense',       32, 0),
(32, 11, 'Johan Venegas',        'Venegas',    'FWD', 'Saprissa',          33, 0),
(32,  7, 'Alonso Martínez',      'A. Martínez','FWD', 'Alajuelense',       24, 0);

-- ============================================================
-- FRANÇA (selecao_id = 33)
-- ============================================================
INSERT OR IGNORE INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao) VALUES
(33,  1, 'Mike Maignan',         'Maignan',    'GK',  'AC Milão',          29, 0),
(33, 12, 'Alphonse Areola',      'Areola',     'GK',  'West Ham',          31, 0),
(33,  2, 'Benjamin Pavard',      'B. Pavard',  'DEF', 'Inter Milão',       28, 0),
(33,  4, 'Raphaël Varane',       'Varane',     'DEF', 'Como',              31, 0),
(33,  5, 'Jules Koundé',         'Koundé',     'DEF', 'FC Barcelona',      25, 0),
(33,  3, 'Theo Hernández',       'T. Hernández','DEF','AC Milão',          27, 0),
(33,  8, 'Aurélien Tchouaméni',  'Tchouaméni', 'MID', 'Real Madrid',       24, 0),
(33,  6, 'N''Golo Kanté',        'Kanté',      'MID', 'Al-Ittihad',        33, 0),
(33,  7, 'Antoine Griezmann',    'Griezmann',  'FWD', 'Atlético de Madrid',33, 0),
(33, 10, 'Kylian Mbappé',        'Mbappé',     'FWD', 'Real Madrid',       26, 1),
(33, 11, 'Ousmane Dembélé',      'Dembélé',    'FWD', 'Paris SG',          27, 0),
(33,  9, 'Olivier Giroud',       'Giroud',     'FWD', 'LA Galaxy',         38, 0),
(33, 14, 'Marcus Thuram',        'M. Thuram',  'FWD', 'Inter Milão',       27, 0);

-- ============================================================
-- NORUEGA (selecao_id = 34)
-- ============================================================
INSERT OR IGNORE INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao) VALUES
(34,  1, 'Ørjan Nyland',         'Nyland',     'GK',  'Brentford',         34, 0),
(34, 12, 'Jorgen Strand Larsen', 'Strand L.',  'GK',  'Celta de Vigo',     24, 0),
(34,  2, 'Kristoffer Ajer',      'Ajer',       'DEF', 'Brentford',         26, 0),
(34,  3, 'Leo Skiri Østigård',   'Østigård',   'DEF', 'Napoli',            24, 0),
(34,  4, 'Andreas Hanche-Olsen', 'Hanche-Olsen','DEF','Gent',              26, 0),
(34,  5, 'Birger Meling',        'Meling',     'DEF', 'Rennes',            30, 0),
(34,  8, 'Martin Ødegaard',      'Ødegaard',   'MID', 'Arsenal',           26, 0),
(34,  6, 'Sander Berge',         'Berge',      'MID', 'Fulham',            26, 0),
(34,  7, 'Antonio Nusa',         'Nusa',       'MID', 'Club Brugge',       19, 0),
(34,  9, 'Erling Haaland',       'Haaland',    'FWD', 'Manchester City',   24, 1),
(34, 11, 'Alexander Sørloth',    'Sørloth',    'FWD', 'Atlético de Madrid',28, 0),
(34, 10, 'Mohamed Elyounoussi',  'Elyounoussi','FWD', 'Celtic',            30, 0);

-- ============================================================
-- SENEGAL (selecao_id = 35)
-- ============================================================
INSERT OR IGNORE INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao) VALUES
(35,  1, 'Édouard Mendy',        'Mendy',      'GK',  'Al-Ahli',           32, 0),
(35, 12, 'Seny Dieng',           'Dieng',      'GK',  'Middlesbrough',     31, 0),
(35,  2, 'Bouna Sarr',           'Sarr',       'DEF', 'Bayern München',    32, 0),
(35,  3, 'Kalidou Koulibaly',    'Koulibaly',  'DEF', 'Al-Hilal',          33, 0),
(35,  4, 'Abdou Diallo',         'A. Diallo',  'DEF', 'RB Leipzig',        28, 0),
(35,  5, 'Fodé Ballo-Touré',     'Ballo-Touré','DEF', 'AC Milão',          27, 0),
(35,  8, 'Idrissa Gueye',        'Gueye',      'MID', 'Everton',           34, 0),
(35,  6, 'Nampalys Mendy',       'N. Mendy',   'MID', 'Leicester City',    32, 0),
(35, 10, 'Pape Matar Sarr',      'P.M. Sarr',  'MID', 'Tottenham',         22, 0),
(35,  9, 'Sadio Mané',           'Mané',       'FWD', 'Al-Nassr',          32, 1),
(35, 11, 'Ismaïla Sarr',         'I. Sarr',    'FWD', 'Crystal Palace',    26, 0),
(35,  7, 'Nicolas Jackson',      'Jackson',    'FWD', 'Chelsea',           23, 0);

-- ============================================================
-- IRAQUE (selecao_id = 36)
-- ============================================================
INSERT OR IGNORE INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao) VALUES
(36,  1, 'Mohammed Hameed',      'Hameed',     'GK',  'Al-Zawraa',         29, 0),
(36, 12, 'Jalal Hassan',         'J. Hassan',  'GK',  'Al-Quwa Al-Jawiya', 33, 0),
(36,  2, 'Ahmed Ibrahim',        'A. Ibrahim', 'DEF', 'Al-Zawraa',         26, 0),
(36,  3, 'Ali Adnan',            'Ali Adnan',  'DEF', 'FC Cincinnati',     31, 0),
(36,  4, 'Saad Natiq',           'Natiq',      'DEF', 'Al-Quwa Al-Jawiya', 28, 0),
(36,  5, 'Rebin Sulaka',         'Sulaka',     'DEF', 'Besiktas',          26, 0),
(36,  8, 'Amjed Atwan',          'Atwan',      'MID', 'Al-Zawraa',         27, 0),
(36,  6, 'Mohanad Ali',          'M. Ali',     'MID', 'Al-Shorta',         26, 0),
(36, 10, 'Humam Tariq',          'Tariq',      'MID', 'Al-Quwa Al-Jawiya', 24, 1),
(36,  9, 'Aymen Hussein',        'A. Hussein', 'FWD', 'Al-Quwa Al-Jawiya', 27, 0),
(36, 11, 'Martyn Waghorn',       'Waghorn',    'FWD', 'Al-Zawraa',         28, 0),
(36,  7, 'Ahmed Yasin',          'A. Yasin',   'FWD', 'NEC Nijmegen',      30, 0);

-- ============================================================
-- PORTUGAL (selecao_id = 37)
-- ============================================================
INSERT OR IGNORE INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao) VALUES
(37,  1, 'Diogo Costa',          'D. Costa',   'GK',  'FC Porto',          25, 0),
(37, 12, 'Rui Patrício',         'R. Patrício','GK',  'Roma',              36, 0),
(37,  2, 'João Cancelo',         'Cancelo',    'DEF', 'FC Barcelona',      30, 0),
(37,  3, 'Pepe',                 'Pepe',       'DEF', 'FC Porto',          41, 0),
(37,  4, 'Rúben Dias',           'R. Dias',    'DEF', 'Manchester City',   27, 0),
(37,  5, 'Nuno Mendes',          'N. Mendes',  'DEF', 'Paris SG',          22, 0),
(37,  8, 'Bernardo Silva',       'B. Silva',   'MID', 'Manchester City',   30, 0),
(37,  6, 'Vitinha',              'Vitinha',    'MID', 'Paris SG',          25, 0),
(37,  7, 'Bruno Fernandes',      'B. Fernandes','MID','Manchester Utd',    30, 0),
(37, 10, 'Bernardo Fernandes',   'B. Fern.',   'MID', 'Fenerbahçe',        29, 0),
(37,  9, 'Cristiano Ronaldo',    'CR7',        'FWD', 'Al-Nassr',          39, 1),
(37, 11, 'Rafael Leão',          'R. Leão',    'FWD', 'AC Milão',          25, 0),
(37, 17, 'Gonçalo Ramos',        'G. Ramos',   'FWD', 'Paris SG',          23, 0);

-- ============================================================
-- RD CONGO (selecao_id = 38)
-- ============================================================
INSERT OR IGNORE INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao) VALUES
(38,  1, 'Joël Kiassumbua',      'Kiassumbua', 'GK',  'Kortrijk',          32, 0),
(38, 12, 'Parfait Mandanda',     'Mandanda',   'GK',  'Reims',             36, 0),
(38,  2, 'Marcel Tisserand',     'Tisserand',  'DEF', 'Fenerbahçe',        31, 0),
(38,  3, 'Chancel Mbemba',       'Mbemba',     'DEF', 'OM Marseille',      30, 0),
(38,  4, 'Arthur Masuaku',       'Masuaku',    'DEF', 'Besiktas',          30, 0),
(38,  5, 'Nuno Da Costa',        'N. Da Costa','DEF', 'Strasbourg',        33, 0),
(38,  8, 'Yannick Bolasie',      'Bolasie',    'MID', 'Kasimpasa',         34, 0),
(38,  6, 'Cédric Bakambu',       'Bakambu',    'MID', 'OM Marseille',      33, 1),
(38, 10, 'Théo Bongonda',        'Bongonda',   'MID', 'Genk',              29, 0),
(38,  9, 'Dieumerci Mbokani',    'Mbokani',    'FWD', 'TP Mazembe',        38, 0),
(38, 11, 'Jonathan Bolingi',     'Bolingi',    'FWD', 'APOEL',             31, 0),
(38,  7, 'Leki Koyamba',         'Koyamba',    'FWD', 'AS Vita Club',      25, 0);

-- ============================================================
-- BOLÍVIA (selecao_id = 39)
-- ============================================================
INSERT OR IGNORE INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao) VALUES
(39,  1, 'Carlos Lampe',         'Lampe',      'GK',  'Bolívar',           36, 0),
(39, 12, 'Guillermo Viscarra',   'Viscarra',   'GK',  'Bolívar',           31, 0),
(39,  2, 'Luis Haquin',          'Haquin',     'DEF', 'Bolívar',           28, 0),
(39,  3, 'José Sagredo',         'Sagredo',    'DEF', 'The Strongest',     26, 0),
(39,  4, 'Jairo Quinteros',      'Quinteros',  'DEF', 'Bolívar',           30, 0),
(39,  5, 'Héctor Cuellar',       'Cuellar',    'DEF', 'The Strongest',     29, 0),
(39,  8, 'Ramiro Vaca',          'R. Vaca',    'MID', 'Bolívar',           33, 1),
(39,  6, 'Diego Bejarano',       'Bejarano',   'MID', 'Oriente Petrolero', 28, 0),
(39, 10, 'Erwin Saavedra',       'Saavedra',   'MID', 'Bolívar',           27, 0),
(39,  9, 'Marcelo Martins',      'M. Martins', 'FWD', 'Al-Ain',            35, 0),
(39, 11, 'Rodrigo Ramallo',      'Ramallo',    'FWD', 'Bolívar',           32, 0),
(39,  7, 'Víctor Abrego',        'Abrego',     'FWD', 'The Strongest',     26, 0);

-- ============================================================
-- UZBEQUISTÃO (selecao_id = 40)
-- ============================================================
INSERT OR IGNORE INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao) VALUES
(40,  1, 'Abduvohid Nishonov',   'Nishonov',   'GK',  'Lokomotiv Tashkent',29, 0),
(40, 12, 'Otabek Shukurov',      'Shukurov',   'GK',  'AGMK',              28, 0),
(40,  2, 'Jasur Yakhshiboev',    'Yakhshiboev','DEF', 'Pakhtakor',         27, 0),
(40,  3, 'Husain Norchaev',      'Norchaev',   'DEF', 'Pakhtakor',         26, 0),
(40,  4, 'Sanjar Tursunov',      'Tursunov',   'DEF', 'Lokomotiv Tashkent',28, 0),
(40,  5, 'Sherzod Nishonov',     'S. Nishonov','DEF', 'Navbahor Namangan', 25, 0),
(40,  8, 'Otabek Shukurov',      'O. Shukurov','MID', 'AGMK',              24, 0),
(40,  6, 'Bobur Abdixoliqov',    'Abdixoliqov','MID', 'Pakhtakor',         27, 1),
(40, 10, 'Jaloliddin Masharipov','Masharipov', 'MID', 'Pakhtakor',         31, 0),
(40,  9, 'Eldor Shomurodov',     'Shomurodov', 'FWD', 'Roma',              28, 0),
(40, 11, 'Abbosbek Fayzullayev', 'Fayzullayev','FWD', 'Al-Nassr',          23, 0),
(40,  7, 'Jamshid Iskanderov',   'Iskanderov', 'FWD', 'AGMK',              26, 0);

-- ============================================================
-- BÉLGICA (selecao_id = 41)
-- ============================================================
INSERT OR IGNORE INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao) VALUES
(41,  1, 'Thibaut Courtois',     'Courtois',   'GK',  'Real Madrid',       32, 0),
(41, 12, 'Koen Casteels',        'Casteels',   'GK',  'VfL Wolfsburg',     32, 0),
(41,  2, 'Thomas Meunier',       'Meunier',    'DEF', 'Trabzonspor',       32, 0),
(41,  3, 'Toby Alderweireld',    'Alderweireld','DEF','Antwerp',           35, 0),
(41,  4, 'Wout Faes',            'Faes',       'DEF', 'Leicester City',    26, 0),
(41,  5, 'Arthur Theate',        'Theate',     'DEF', 'Rennes',            23, 0),
(41,  8, 'Kevin De Bruyne',      'De Bruyne',  'MID', 'Manchester City',   33, 1),
(41,  6, 'Axel Witsel',          'Witsel',     'MID', 'Atlético de Madrid',35, 0),
(41,  7, 'Jeremy Doku',          'Doku',       'FWD', 'Manchester City',   22, 0),
(41, 10, 'Eden Hazard',          'Hazard',     'FWD', 'Aposentado',        33, 0),
(41,  9, 'Romelu Lukaku',        'Lukaku',     'FWD', 'Roma',              31, 0),
(41, 11, 'Lois Openda',          'Openda',     'FWD', 'RB Leipzig',        24, 0),
(41, 14, 'Leandro Trossard',     'Trossard',   'FWD', 'Arsenal',           29, 0);

-- ============================================================
-- IRÃ (selecao_id = 42)
-- ============================================================
INSERT OR IGNORE INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao) VALUES
(42,  1, 'Alireza Beiranvand',   'Beiranvand',  'GK', 'Antwerp',           32, 0),
(42, 12, 'Hossein Hosseini',     'Hosseini',    'GK', 'Persepolis',        29, 0),
(42,  2, 'Ramin Rezaeian',       'Rezaeian',    'DEF','Sepahan',           33, 0),
(42,  3, 'Majid Hosseini',       'M. Hosseini', 'DEF','Kasimpasa',         27, 0),
(42,  4, 'Shoja Khalilzadeh',    'Khalilzadeh', 'DEF','Persepolis',        34, 0),
(42,  5, 'Milad Mohammadi',      'M. Mohammadi','DEF','Akhmat Grozny',     31, 0),
(42,  8, 'Ali Karimi',           'A. Karimi',   'MID','Sepahan',           27, 0),
(42,  6, 'Saeid Ezatolahi',      'Ezatolahi',   'MID','Rayo Vallecano',    28, 0),
(42, 10, 'Vahid Amiri',          'V. Amiri',    'MID','Persepolis',        34, 1),
(42,  9, 'Mehdi Taremi',         'Taremi',      'FWD','Inter Milão',       32, 0),
(42, 11, 'Sardar Azmoun',        'Azmoun',      'FWD','Bayer Leverkusen',  30, 0),
(42,  7, 'Saman Ghoddos',        'Ghoddos',     'FWD','Brentford',         30, 0);

-- ============================================================
-- EGITO (selecao_id = 43)
-- ============================================================
INSERT OR IGNORE INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao) VALUES
(43,  1, 'Mohamed El-Shenawy',   'El-Shenawy', 'GK',  'Al-Ahly',           36, 0),
(43, 12, 'Mohammed Abu Gabal',   'Gabaski',    'GK',  'Zamalek',           37, 0),
(43,  2, 'Ahmed Hegazy',         'Hegazy',     'DEF', 'Al-Ittihad',        34, 0),
(43,  3, 'Omar Kamal',           'O. Kamal',   'DEF', 'Al-Ahly',           26, 0),
(43,  4, 'Baher El-Mohamady',    'El-Mohamady','DEF', 'Al-Ahly',           35, 0),
(43,  5, 'Ahmed Fatouh',         'Fatouh',     'DEF', 'Zamalek',           28, 0),
(43,  8, 'Tarek Hamed',          'Hamed',      'MID', 'Pyramids FC',       35, 0),
(43,  6, 'Amr El-Sulaya',        'El-Sulaya',  'MID', 'Al-Ahly',           28, 0),
(43, 10, 'Trezeguet',            'Trezeguet',  'MID', 'Trabzonspor',       29, 0),
(43,  9, 'Mohamed Salah',        'Salah',      'FWD', 'Liverpool',         32, 1),
(43, 11, 'Mostafa Mohamed',      'Mostafa',    'FWD', 'Galatasaray',       26, 0),
(43,  7, 'Marwan Hamdi',         'M. Hamdi',   'FWD', 'Zamalek',           27, 0);

-- ============================================================
-- NOVA ZELÂNDIA (selecao_id = 44)
-- ============================================================
INSERT OR IGNORE INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao) VALUES
(44,  1, 'Stefan Marinovic',     'Marinovic',  'GK',  'Vancouver Whitecaps',34, 0),
(44, 12, 'Jake Gleeson',         'Gleeson',    'GK',  'Portland Timbers',  34, 0),
(44,  2, 'Liberato Cacace',      'Cacace',     'DEF', 'Empoli',            23, 0),
(44,  3, 'Winston Reid',         'Reid',       'DEF', 'Brentford',         35, 0),
(44,  4, 'Michael Boxall',       'Boxall',     'DEF', 'Minnesota United',  35, 0),
(44,  5, 'Nando de Wijs',        'De Wijs',    'DEF', 'Ipswich Town',      28, 0),
(44,  8, 'Ryan Thomas',          'R. Thomas',  'MID', 'PSV Eindhoven',     28, 0),
(44,  6, 'Clayton Lewis',        'C. Lewis',   'MID', 'Auckland City',     28, 0),
(44, 10, 'Elijah Just',          'Just',       'MID', 'SC Heerenveen',     23, 0),
(44,  9, 'Chris Wood',           'C. Wood',    'FWD', 'Nottingham Forest', 32, 1),
(44, 11, 'Matthew Garbett',      'Garbett',    'FWD', 'Barnsley',          24, 0),
(44,  7, 'Sarpreet Singh',       'Singh',      'FWD', 'Borussia MG',       25, 0);

-- ============================================================
-- INGLATERRA (selecao_id = 45)
-- ============================================================
INSERT OR IGNORE INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao) VALUES
(45,  1, 'Jordan Pickford',      'Pickford',   'GK',  'Everton',           30, 0),
(45, 12, 'Aaron Ramsdale',       'Ramsdale',   'GK',  'Southampton',       26, 0),
(45,  2, 'Kyle Walker',          'Walker',     'DEF', 'Manchester City',   34, 0),
(45,  3, 'Harry Maguire',        'Maguire',    'DEF', 'Manchester Utd',    31, 0),
(45,  4, 'John Stones',          'Stones',     'DEF', 'Manchester City',   30, 0),
(45,  5, 'Luke Shaw',            'Shaw',       'DEF', 'Manchester Utd',    29, 0),
(45,  8, 'Declan Rice',          'D. Rice',    'MID', 'Arsenal',           25, 0),
(45, 10, 'Jude Bellingham',      'Bellingham', 'MID', 'Real Madrid',       21, 1),
(45,  7, 'Phil Foden',           'Foden',      'MID', 'Manchester City',   24, 0),
(45,  9, 'Harry Kane',           'Kane',       'FWD', 'Bayern München',    31, 0),
(45, 11, 'Bukayo Saka',          'Saka',       'FWD', 'Arsenal',           23, 0),
(45, 14, 'Marcus Rashford',      'Rashford',   'FWD', 'Manchester Utd',    26, 0),
(45, 20, 'Cole Palmer',          'C. Palmer',  'MID', 'Chelsea',           22, 0);

-- ============================================================
-- ESCÓCIA (selecao_id = 46)
-- ============================================================
INSERT OR IGNORE INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao) VALUES
(46,  1, 'Craig Gordon',         'C. Gordon',  'GK',  'Heart of Midlothian',41, 0),
(46, 12, 'Zander Clark',         'Clark',      'GK',  'Heart of Midlothian',33, 0),
(46,  2, 'Anthony Ralston',      'Ralston',    'DEF', 'Celtic',            25, 0),
(46,  3, 'Grant Hanley',         'Hanley',     'DEF', 'Norwich City',      33, 0),
(46,  4, 'Scott McKenna',        'McKenna',    'DEF', 'Nottingham Forest', 27, 0),
(46,  5, 'Andrew Robertson',     'Robertson',  'DEF', 'Liverpool',         30, 1),
(46,  8, 'John McGinn',          'McGinn',     'MID', 'Aston Villa',       30, 0),
(46,  6, 'Callum McGregor',      'McGregor',   'MID', 'Celtic',            31, 0),
(46, 10, 'Billy Gilmour',        'Gilmour',    'MID', 'Brighton',          23, 0),
(46,  9, 'Che Adams',            'Adams',      'FWD', 'Southampton',       28, 0),
(46, 11, 'Lyndon Dykes',         'Dykes',      'FWD', 'QPR',               29, 0),
(46,  7, 'Ryan Christie',        'Christie',   'FWD', 'Bournemouth',       29, 0);

-- ============================================================
-- GANA (selecao_id = 47)
-- ============================================================
INSERT OR IGNORE INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao) VALUES
(47,  1, 'Lawrence Ati Zigi',    'Ati Zigi',   'GK',  'St. Gallen',        27, 0),
(47, 12, 'Abdul Manaf Nurudeen', 'Nurudeen',   'GK',  'Kasimpasa',         25, 0),
(47,  2, 'Tariq Lamptey',        'Lamptey',    'DEF', 'Brighton',          23, 0),
(47,  3, 'Alexander Djiku',      'Djiku',      'DEF', 'Fenerbahçe',        29, 0),
(47,  4, 'Daniel Amartey',       'Amartey',    'DEF', 'Leicester City',    29, 0),
(47,  5, 'Gideon Mensah',        'Mensah',     'DEF', 'Auxerre',           25, 0),
(47,  8, 'Thomas Partey',        'Partey',     'MID', 'Arsenal',           31, 1),
(47,  6, 'Mohammed Kudus',       'Kudus',      'MID', 'West Ham',          24, 0),
(47,  7, 'Joseph Paintsil',      'Paintsil',   'MID', 'Genk',              26, 0),
(47,  9, 'Inaki Williams',       'I. Williams','FWD', 'Athletic Bilbao',   30, 0),
(47, 11, 'Jordan Ayew',          'J. Ayew',    'FWD', 'Al-Qadsiah',        32, 0),
(47, 10, 'André Ayew',           'A. Ayew',    'FWD', 'Nottingham Forest', 34, 0);

-- ============================================================
-- PANAMÁ (selecao_id = 48)
-- ============================================================
INSERT OR IGNORE INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao) VALUES
(48,  1, 'Luis Mejía',           'Mejía',      'GK',  'Independiente',     31, 0),
(48, 12, 'Orlando Mosquera',     'Mosquera',   'GK',  'CD Árabe Unido',    28, 0),
(48,  2, 'Édgar Yoel Bárcenas',  'Bárcenas',   'DEF', 'NY Red Bulls',      30, 0),
(48,  3, 'Harold Cummings',      'Cummings',   'DEF', 'Santos Laguna',     28, 0),
(48,  4, 'Eric Davis',           'E. Davis',   'DEF', 'CD Árabe Unido',    35, 0),
(48,  5, 'Fidel Escobar',        'Escobar',    'DEF', 'New England Revolution',28, 0),
(48,  8, 'Adalberto Carrasquilla','Carrasquilla','MID','Watford',           26, 0),
(48,  6, 'Anibal Godoy',         'Godoy',      'MID', 'Nashville SC',      36, 1),
(48, 10, 'Armando Cooper',       'Cooper',     'MID', 'Esbjerg',           34, 0),
(48,  9, 'Ismael Díaz',          'I. Díaz',    'FWD', 'Deportivo Pereira', 24, 0),
(48, 11, 'Alberto Quintero',     'Quintero',   'FWD', 'Árabe Unido',       36, 0),
(48,  7, 'Gabriel Torres',       'G. Torres',  'FWD', 'Árabe Unido',       35, 0);
