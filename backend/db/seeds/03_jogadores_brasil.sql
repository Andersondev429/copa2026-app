PRAGMA foreign_keys = ON;

-- Jogadores da Seleção Brasileira
-- selecao_id = 25 (Brasil, cabeça do Grupo G)

INSERT OR IGNORE INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao) VALUES
-- Goleiros
(25, 1,  'Ederson Santana de Moraes',   'Ederson',          'GK',  'Manchester City',    31, 0),
(25, 12, 'Weverton Pereira da Silva',   'Weverton',         'GK',  'Palmeiras',          37, 0),
(25, 23, 'Bento Krepski',               'Bento',            'GK',  'Al-Qadsiah',         25, 0),

-- Defensores
(25, 2,  'Danilo Luiz da Silva',        'Danilo',           'DEF', 'Flamengo',           33, 1),
(25, 3,  'Guilherme Arana',             'Guilherme Arana',  'DEF', 'Atlético MG',        27, 0),
(25, 4,  'Marquinhos',                  'Marquinhos',       'DEF', 'PSG',                30, 0),
(25, 5,  'Gabriel Magalhães',           'Gabriel Magalhães','DEF', 'Arsenal',            26, 0),
(25, 6,  'Éder Militão',               'Éder Militão',    'DEF', 'Real Madrid',        26, 0),
(25, 13, 'Alex Telles',                 'Alex Telles',      'DEF', NULL,                 31, 0),
(25, 22, 'Vanderson',                   'Vanderson',        'DEF', 'Monaco',             23, 0),

-- Meias
(25, 8,  'Bruno Guimarães',             'Bruno Guimarães',  'MID', 'Newcastle',          27, 0),
(25, 10, 'Neymar Jr.',                  'Neymar Jr.',       'MID', 'Al-Hilal',           33, 0),
(25, 15, 'Casemiro',                    'Casemiro',         'MID', 'Manchester United',  32, 0),
(25, 16, 'Gerson',                      'Gerson',           'MID', 'Flamengo',           27, 0),
(25, 17, 'Rodrygo Goes',               'Rodrygo',          'MID', 'Real Madrid',        23, 0),
(25, 19, 'Lucas Paquetá',              'Lucas Paquetá',   'MID', 'West Ham',           27, 0),

-- Atacantes
(25, 7,  'Vinícius José Paixão de Oliveira Júnior', 'Vinícius Jr.',  'FWD', 'Real Madrid',        24, 0),
(25, 9,  'Richarlison de Andrade',      'Richarlison',      'FWD', 'Tottenham',          27, 0),
(25, 11, 'Raphael Dias Belloli',        'Raphinha',         'FWD', 'Barcelona',          28, 0),
(25, 14, 'Endrick Felipe Moreira',      'Endrick',          'FWD', 'Real Madrid',        18, 0),
(25, 18, 'Gabriel Martinelli',          'Gabriel Martinelli','FWD','Arsenal',            22, 0),
(25, 20, 'Savinho',                     'Savinho',          'FWD', 'Manchester City',    20, 0),
(25, 21, 'Evanilson',                   'Evanilson',        'FWD', 'Bournemouth',        25, 0);
