-- Seeds: Seleções Copa 2026
PRAGMA foreign_keys = ON;

-- Grupo A
INSERT OR IGNORE INTO selecoes (nome, nome_pt, codigo_iso, bandeira_emoji, confederacao, grupo, pote, eh_cabeca_chave, eh_sede, treinador, ranking_fifa) VALUES
('Mexico',       'México',             'MX', '🇲🇽', 'CONCACAF', 'A', 1, 1, 1, 'Javier Aguirre',    13),
('South Korea',  'Coreia do Sul',      'KR', '🇰🇷', 'AFC',      'A', 3, 0, 0, 'Hong Myung-bo',     23),
('Czech Republic','República Tcheca',  'CZ', '🇨🇿', 'UEFA',     'A', 3, 0, 0, 'Ivan Hasek',        37),
('South Africa', 'África do Sul',      'ZA', '🇿🇦', 'CAF',      'A', 4, 0, 0, 'Hugo Broos',        62);

-- Grupo B
INSERT OR IGNORE INTO selecoes (nome, nome_pt, codigo_iso, bandeira_emoji, confederacao, grupo, pote, eh_cabeca_chave, eh_sede, treinador, ranking_fifa) VALUES
('Canada',       'Canadá',             'CA', '🇨🇦', 'CONCACAF', 'B', 1, 1, 1, 'Jesse Marsch',      41),
('Bosnia and Herzegovina','Bósnia e Herzegovina','BA','🇧🇦','UEFA','B', 3, 0, 0, 'Sergej Barbarez', 61),
('Qatar',        'Catar',              'QA', '🇶🇦', 'AFC',      'B', 4, 0, 0, 'Marquez Lopez',     37),
('Switzerland',  'Suíça',              'CH', '🇨🇭', 'UEFA',     'B', 2, 0, 0, 'Murat Yakin',       20);

-- Grupo C
INSERT OR IGNORE INTO selecoes (nome, nome_pt, codigo_iso, bandeira_emoji, confederacao, grupo, pote, eh_cabeca_chave, eh_sede, treinador, ranking_fifa) VALUES
('Argentina',    'Argentina',          'AR', '🇦🇷', 'CONMEBOL', 'C', 1, 1, 0, 'Lionel Scaloni',    1),
('Croatia',      'Croácia',            'HR', '🇭🇷', 'UEFA',     'C', 2, 0, 0, 'Zlatko Dalic',      10),
('Morocco',      'Marrocos',           'MA', '🇲🇦', 'CAF',      'C', 2, 0, 0, 'Walid Regragui',    14),
('Ecuador',      'Equador',            'EC', '🇪🇨', 'CONMEBOL', 'C', 3, 0, 0, 'Sebastian Beccacece', 42);

-- Grupo D
INSERT OR IGNORE INTO selecoes (nome, nome_pt, codigo_iso, bandeira_emoji, confederacao, grupo, pote, eh_cabeca_chave, eh_sede, treinador, ranking_fifa) VALUES
('United States','EUA',                'US', '🇺🇸', 'CONCACAF', 'D', 1, 1, 1, 'Mauricio Pochettino', 16),
('Australia',    'Austrália',          'AU', '🇦🇺', 'AFC',      'D', 3, 0, 0, 'Tony Popovic',      23),
('Paraguay',     'Paraguai',           'PY', '🇵🇾', 'CONMEBOL', 'D', 3, 0, 0, 'Gustavo Alfaro',    59),
('Turkey',       'Turquia',            'TR', '🇹🇷', 'UEFA',     'D', 2, 0, 0, 'Vincenzo Montella', 29);

-- Grupo E
INSERT OR IGNORE INTO selecoes (nome, nome_pt, codigo_iso, bandeira_emoji, confederacao, grupo, pote, eh_cabeca_chave, eh_sede, treinador, ranking_fifa) VALUES
('Germany',      'Alemanha',           'DE', '🇩🇪', 'UEFA',     'E', 1, 1, 0, 'Julian Nagelsmann', 12),
('Japan',        'Japão',              'JP', '🇯🇵', 'AFC',      'E', 2, 0, 0, 'Hajime Moriyasu',   15),
('Ivory Coast',  'Costa do Marfim',    'CI', '🇨🇮', 'CAF',      'E', 3, 0, 0, 'Emerse Fae',        52),
('Curacao',      'Curaçao',            'CW', '🇨🇼', 'CONCACAF', 'E', 4, 0, 0, 'Remko Bicentini',   81);

-- Grupo F
INSERT OR IGNORE INTO selecoes (nome, nome_pt, codigo_iso, bandeira_emoji, confederacao, grupo, pote, eh_cabeca_chave, eh_sede, treinador, ranking_fifa) VALUES
('Netherlands',  'Holanda',            'NL', '🇳🇱', 'UEFA',     'F', 1, 1, 0, 'Ronald Koeman',      7),
('Sweden',       'Suécia',             'SE', '🇸🇪', 'UEFA',     'F', 2, 0, 0, 'Jon Dahl Tomasson',  25),
('Tunisia',      'Tunísia',            'TN', '🇹🇳', 'CAF',      'F', 3, 0, 0, 'Faouzi Benzarti',    55),
('Syria',        'Síria',              'SY', '🇸🇾', 'AFC',      'F', 4, 0, 0, 'Hector Cuper',       85);

-- Grupo G
INSERT OR IGNORE INTO selecoes (nome, nome_pt, codigo_iso, bandeira_emoji, confederacao, grupo, pote, eh_cabeca_chave, eh_sede, treinador, ranking_fifa) VALUES
('Brazil',       'Brasil',             'BR', '🇧🇷', 'CONMEBOL', 'G', 1, 1, 0, 'Carlo Ancelotti',    5),
('Nigeria',      'Nigéria',            'NG', '🇳🇬', 'CAF',      'G', 3, 0, 0, 'Eric Chelle',        47),
('Colombia',     'Colômbia',           'CO', '🇨🇴', 'CONMEBOL', 'G', 2, 0, 0, 'Nestor Lorenzo',     18),
('Saudi Arabia', 'Arábia Saudita',     'SA', '🇸🇦', 'AFC',      'G', 3, 0, 0, 'Herve Renard',       57);

-- Grupo H
INSERT OR IGNORE INTO selecoes (nome, nome_pt, codigo_iso, bandeira_emoji, confederacao, grupo, pote, eh_cabeca_chave, eh_sede, treinador, ranking_fifa) VALUES
('Spain',        'Espanha',            'ES', '🇪🇸', 'UEFA',     'H', 1, 1, 0, 'Luis de la Fuente',  3),
('Uruguay',      'Uruguai',            'UY', '🇺🇾', 'CONMEBOL', 'H', 2, 0, 0, 'Marcelo Bielsa',    17),
('Cape Verde',   'Cabo Verde',         'CV', '🇨🇻', 'CAF',      'H', 4, 0, 0, 'Pedro Brito',        73),
('Costa Rica',   'Costa Rica',         'CR', '🇨🇷', 'CONCACAF', 'H', 3, 0, 0, 'Miguel Herrera',    50);

-- Grupo I
INSERT OR IGNORE INTO selecoes (nome, nome_pt, codigo_iso, bandeira_emoji, confederacao, grupo, pote, eh_cabeca_chave, eh_sede, treinador, ranking_fifa) VALUES
('France',       'França',             'FR', '🇫🇷', 'UEFA',     'I', 1, 1, 0, 'Didier Deschamps',   2),
('Norway',       'Noruega',            'NO', '🇳🇴', 'UEFA',     'I', 2, 0, 0, 'Stale Solbakken',    21),
('Senegal',      'Senegal',            'SN', '🇸🇳', 'CAF',      'I', 2, 0, 0, 'Aliou Cisse',        19),
('Iraq',         'Iraque',             'IQ', '🇮🇶', 'AFC',      'I', 4, 0, 0, 'Jesus Casas',        67);

-- Grupo J
INSERT OR IGNORE INTO selecoes (nome, nome_pt, codigo_iso, bandeira_emoji, confederacao, grupo, pote, eh_cabeca_chave, eh_sede, treinador, ranking_fifa) VALUES
('Portugal',     'Portugal',           'PT', '🇵🇹', 'UEFA',     'J', 1, 1, 0, 'Roberto Martinez',   6),
('DR Congo',     'Rep. Dem. Congo',    'CD', '🇨🇩', 'CAF',      'J', 3, 0, 0, 'Sebastien Desabre',  56),
('Bolivia',      'Bolívia',            'BO', '🇧🇴', 'CONMEBOL', 'J', 4, 0, 0, 'Oscar Villegas',     79),
('Uzbekistan',   'Uzbequistão',        'UZ', '🇺🇿', 'AFC',      'J', 4, 0, 0, 'Srecko Katanec',     71);

-- Grupo K
INSERT OR IGNORE INTO selecoes (nome, nome_pt, codigo_iso, bandeira_emoji, confederacao, grupo, pote, eh_cabeca_chave, eh_sede, treinador, ranking_fifa) VALUES
('Belgium',      'Bélgica',            'BE', '🇧🇪', 'UEFA',     'K', 1, 1, 0, 'Rudi Garcia',        4),
('Iran',         'Irã',                'IR', '🇮🇷', 'AFC',      'K', 2, 0, 0, 'Amir Ghalenoei',     22),
('Egypt',        'Egito',              'EG', '🇪🇬', 'CAF',      'K', 3, 0, 0, 'Hossam Hassan',      36),
('New Zealand',  'Nova Zelândia',      'NZ', '🇳🇿', 'OFC',      'K', 4, 0, 0, 'Darren Bazeley',     89);

-- Grupo L
INSERT OR IGNORE INTO selecoes (nome, nome_pt, codigo_iso, bandeira_emoji, confederacao, grupo, pote, eh_cabeca_chave, eh_sede, treinador, ranking_fifa) VALUES
('England',      'Inglaterra',         'GB-ENG', '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 'UEFA', 'L', 1, 1, 0, 'Thomas Tuchel',     9),
('Scotland',     'Escócia',            'GB-SCT', '🏴󠁧󠁢󠁳󠁣󠁴󠁿', 'UEFA', 'L', 3, 0, 0, 'Steve Clarke',     40),
('Ghana',        'Gana',               'GH', '🇬🇭', 'CAF',      'L', 3, 0, 0, 'Otto Addo',         60),
('Panama',       'Panamá',             'PA', '🇵🇦', 'CONCACAF', 'L', 4, 0, 0, 'Thomas Christiansen', 77);
