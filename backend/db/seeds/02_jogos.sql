PRAGMA foreign_keys = ON;
-- Seeds: Jogos fase de grupos Copa 2026 (72 jogos, 12 grupos × 6 jogos)
-- IDs das seleções:
-- Grupo A: México(1), Coreia Sul(2), Rep Tcheca(3), África Sul(4)
-- Grupo B: Canadá(5), Bósnia(6), Catar(7), Suíça(8)
-- Grupo C: Argentina(9), Croácia(10), Marrocos(11), Equador(12)
-- Grupo D: EUA(13), Austrália(14), Paraguai(15), Turquia(16)
-- Grupo E: Alemanha(17), Japão(18), Costa Marfim(19), Curaçao(20)
-- Grupo F: Holanda(21), Suécia(22), Tunísia(23), Síria(24)
-- Grupo G: Brasil(25), Nigéria(26), Colômbia(27), Arábia Saudita(28)
-- Grupo H: Espanha(29), Uruguai(30), Cabo Verde(31), Costa Rica(32)
-- Grupo I: França(33), Noruega(34), Senegal(35), Iraque(36)
-- Grupo J: Portugal(37), RD Congo(38), Bolívia(39), Uzbequistão(40)
-- Grupo K: Bélgica(41), Irã(42), Egito(43), Nova Zelândia(44)
-- Grupo L: Inglaterra(45), Escócia(46), Gana(47), Panamá(48)

-- ============================================================
-- RODADA 1
-- ============================================================

-- Grupo A — 2026-06-11 (Abertura oficial: 20:00 UTC)
-- Rodada 1: time1 vs time4, time2 vs time3
INSERT OR IGNORE INTO jogos (fase, grupo, rodada, selecao_a_id, selecao_b_id, data_hora_utc, estadio, cidade, pais_sede, status) VALUES
('grupo', 'A', 1, 1, 4, '2026-06-11T20:00:00', 'Estádio Azteca', 'Cidade do México', 'México', 'agendado'),
('grupo', 'A', 1, 2, 3, '2026-06-11T18:00:00', 'Estadio Akron', 'Guadalajara', 'México', 'agendado');

-- Grupo B — 2026-06-11
INSERT OR IGNORE INTO jogos (fase, grupo, rodada, selecao_a_id, selecao_b_id, data_hora_utc, estadio, cidade, pais_sede, status) VALUES
('grupo', 'B', 1, 5, 8, '2026-06-11T21:00:00', 'BMO Field', 'Toronto', 'Canadá', 'agendado'),
('grupo', 'B', 1, 6, 7, '2026-06-11T18:00:00', 'BC Place', 'Vancouver', 'Canadá', 'agendado');

-- Grupo C — 2026-06-12
INSERT OR IGNORE INTO jogos (fase, grupo, rodada, selecao_a_id, selecao_b_id, data_hora_utc, estadio, cidade, pais_sede, status) VALUES
('grupo', 'C', 1, 9, 12, '2026-06-12T21:00:00', 'MetLife Stadium', 'Nova York', 'EUA', 'agendado'),
('grupo', 'C', 1, 10, 11, '2026-06-12T18:00:00', 'Gillette Stadium', 'Boston', 'EUA', 'agendado');

-- Grupo D — 2026-06-12
INSERT OR IGNORE INTO jogos (fase, grupo, rodada, selecao_a_id, selecao_b_id, data_hora_utc, estadio, cidade, pais_sede, status) VALUES
('grupo', 'D', 1, 13, 16, '2026-06-12T21:00:00', 'AT&T Stadium', 'Dallas', 'EUA', 'agendado'),
('grupo', 'D', 1, 14, 15, '2026-06-12T18:00:00', 'NRG Stadium', 'Houston', 'EUA', 'agendado');

-- Grupo E — 2026-06-13
INSERT OR IGNORE INTO jogos (fase, grupo, rodada, selecao_a_id, selecao_b_id, data_hora_utc, estadio, cidade, pais_sede, status) VALUES
('grupo', 'E', 1, 17, 20, '2026-06-13T21:00:00', 'Lincoln Financial Field', 'Filadélfia', 'EUA', 'agendado'),
('grupo', 'E', 1, 18, 19, '2026-06-13T18:00:00', 'Hard Rock Stadium', 'Miami', 'EUA', 'agendado');

-- Grupo F — 2026-06-13
INSERT OR IGNORE INTO jogos (fase, grupo, rodada, selecao_a_id, selecao_b_id, data_hora_utc, estadio, cidade, pais_sede, status) VALUES
('grupo', 'F', 1, 21, 24, '2026-06-13T21:00:00', 'Mercedes-Benz Stadium', 'Atlanta', 'EUA', 'agendado'),
('grupo', 'F', 1, 22, 23, '2026-06-13T18:00:00', 'MetLife Stadium', 'Nova York', 'EUA', 'agendado');

-- Grupo G — 2026-06-14
INSERT OR IGNORE INTO jogos (fase, grupo, rodada, selecao_a_id, selecao_b_id, data_hora_utc, estadio, cidade, pais_sede, status) VALUES
('grupo', 'G', 1, 25, 28, '2026-06-14T21:00:00', 'SoFi Stadium', 'Los Angeles', 'EUA', 'agendado'),
('grupo', 'G', 1, 26, 27, '2026-06-14T18:00:00', 'Levi''s Stadium', 'San Francisco', 'EUA', 'agendado');

-- Grupo H — 2026-06-14
INSERT OR IGNORE INTO jogos (fase, grupo, rodada, selecao_a_id, selecao_b_id, data_hora_utc, estadio, cidade, pais_sede, status) VALUES
('grupo', 'H', 1, 29, 32, '2026-06-14T21:00:00', 'Arrowhead Stadium', 'Kansas City', 'EUA', 'agendado'),
('grupo', 'H', 1, 30, 31, '2026-06-14T18:00:00', 'AT&T Stadium', 'Dallas', 'EUA', 'agendado');

-- Grupo I — 2026-06-15
INSERT OR IGNORE INTO jogos (fase, grupo, rodada, selecao_a_id, selecao_b_id, data_hora_utc, estadio, cidade, pais_sede, status) VALUES
('grupo', 'I', 1, 33, 36, '2026-06-15T21:00:00', 'Hard Rock Stadium', 'Miami', 'EUA', 'agendado'),
('grupo', 'I', 1, 34, 35, '2026-06-15T18:00:00', 'Mercedes-Benz Stadium', 'Atlanta', 'EUA', 'agendado');

-- Grupo J — 2026-06-15
INSERT OR IGNORE INTO jogos (fase, grupo, rodada, selecao_a_id, selecao_b_id, data_hora_utc, estadio, cidade, pais_sede, status) VALUES
('grupo', 'J', 1, 37, 40, '2026-06-15T21:00:00', 'Lumen Field', 'Seattle', 'EUA', 'agendado'),
('grupo', 'J', 1, 38, 39, '2026-06-15T18:00:00', 'SoFi Stadium', 'Los Angeles', 'EUA', 'agendado');

-- Grupo K — 2026-06-16
INSERT OR IGNORE INTO jogos (fase, grupo, rodada, selecao_a_id, selecao_b_id, data_hora_utc, estadio, cidade, pais_sede, status) VALUES
('grupo', 'K', 1, 41, 44, '2026-06-16T21:00:00', 'Gillette Stadium', 'Boston', 'EUA', 'agendado'),
('grupo', 'K', 1, 42, 43, '2026-06-16T18:00:00', 'Lincoln Financial Field', 'Filadélfia', 'EUA', 'agendado');

-- Grupo L — 2026-06-16
INSERT OR IGNORE INTO jogos (fase, grupo, rodada, selecao_a_id, selecao_b_id, data_hora_utc, estadio, cidade, pais_sede, status) VALUES
('grupo', 'L', 1, 45, 48, '2026-06-16T21:00:00', 'MetLife Stadium', 'Nova York', 'EUA', 'agendado'),
('grupo', 'L', 1, 46, 47, '2026-06-16T18:00:00', 'NRG Stadium', 'Houston', 'EUA', 'agendado');

-- ============================================================
-- RODADA 2
-- ============================================================

-- Grupo A — 2026-06-17
-- Rodada 2: time1 vs time2, time3 vs time4
INSERT OR IGNORE INTO jogos (fase, grupo, rodada, selecao_a_id, selecao_b_id, data_hora_utc, estadio, cidade, pais_sede, status) VALUES
('grupo', 'A', 2, 1, 2, '2026-06-17T21:00:00', 'Estadio BBVA', 'Monterrey', 'México', 'agendado'),
('grupo', 'A', 2, 3, 4, '2026-06-17T18:00:00', 'Estádio Azteca', 'Cidade do México', 'México', 'agendado');

-- Grupo B — 2026-06-17
INSERT OR IGNORE INTO jogos (fase, grupo, rodada, selecao_a_id, selecao_b_id, data_hora_utc, estadio, cidade, pais_sede, status) VALUES
('grupo', 'B', 2, 5, 6, '2026-06-17T21:00:00', 'Lumen Field', 'Seattle', 'EUA', 'agendado'),
('grupo', 'B', 2, 7, 8, '2026-06-17T18:00:00', 'BMO Field', 'Toronto', 'Canadá', 'agendado');

-- Grupo C — 2026-06-18
INSERT OR IGNORE INTO jogos (fase, grupo, rodada, selecao_a_id, selecao_b_id, data_hora_utc, estadio, cidade, pais_sede, status) VALUES
('grupo', 'C', 2, 9, 10, '2026-06-18T21:00:00', 'Hard Rock Stadium', 'Miami', 'EUA', 'agendado'),
('grupo', 'C', 2, 11, 12, '2026-06-18T18:00:00', 'AT&T Stadium', 'Dallas', 'EUA', 'agendado');

-- Grupo D — 2026-06-18
INSERT OR IGNORE INTO jogos (fase, grupo, rodada, selecao_a_id, selecao_b_id, data_hora_utc, estadio, cidade, pais_sede, status) VALUES
('grupo', 'D', 2, 13, 14, '2026-06-18T21:00:00', 'Mercedes-Benz Stadium', 'Atlanta', 'EUA', 'agendado'),
('grupo', 'D', 2, 15, 16, '2026-06-18T18:00:00', 'Lincoln Financial Field', 'Filadélfia', 'EUA', 'agendado');

-- Grupo E — 2026-06-19
INSERT OR IGNORE INTO jogos (fase, grupo, rodada, selecao_a_id, selecao_b_id, data_hora_utc, estadio, cidade, pais_sede, status) VALUES
('grupo', 'E', 2, 17, 18, '2026-06-19T21:00:00', 'MetLife Stadium', 'Nova York', 'EUA', 'agendado'),
('grupo', 'E', 2, 19, 20, '2026-06-19T18:00:00', 'Gillette Stadium', 'Boston', 'EUA', 'agendado');

-- Grupo F — 2026-06-19
INSERT OR IGNORE INTO jogos (fase, grupo, rodada, selecao_a_id, selecao_b_id, data_hora_utc, estadio, cidade, pais_sede, status) VALUES
('grupo', 'F', 2, 21, 22, '2026-06-19T21:00:00', 'NRG Stadium', 'Houston', 'EUA', 'agendado'),
('grupo', 'F', 2, 23, 24, '2026-06-19T18:00:00', 'Arrowhead Stadium', 'Kansas City', 'EUA', 'agendado');

-- Grupo G — 2026-06-20
INSERT OR IGNORE INTO jogos (fase, grupo, rodada, selecao_a_id, selecao_b_id, data_hora_utc, estadio, cidade, pais_sede, status) VALUES
('grupo', 'G', 2, 25, 26, '2026-06-20T21:00:00', 'Levi''s Stadium', 'San Francisco', 'EUA', 'agendado'),
('grupo', 'G', 2, 27, 28, '2026-06-20T18:00:00', 'Lumen Field', 'Seattle', 'EUA', 'agendado');

-- Grupo H — 2026-06-20
INSERT OR IGNORE INTO jogos (fase, grupo, rodada, selecao_a_id, selecao_b_id, data_hora_utc, estadio, cidade, pais_sede, status) VALUES
('grupo', 'H', 2, 29, 30, '2026-06-20T21:00:00', 'SoFi Stadium', 'Los Angeles', 'EUA', 'agendado'),
('grupo', 'H', 2, 31, 32, '2026-06-20T18:00:00', 'AT&T Stadium', 'Dallas', 'EUA', 'agendado');

-- Grupo I — 2026-06-21
INSERT OR IGNORE INTO jogos (fase, grupo, rodada, selecao_a_id, selecao_b_id, data_hora_utc, estadio, cidade, pais_sede, status) VALUES
('grupo', 'I', 2, 33, 34, '2026-06-21T21:00:00', 'MetLife Stadium', 'Nova York', 'EUA', 'agendado'),
('grupo', 'I', 2, 35, 36, '2026-06-21T18:00:00', 'Hard Rock Stadium', 'Miami', 'EUA', 'agendado');

-- Grupo J — 2026-06-21
INSERT OR IGNORE INTO jogos (fase, grupo, rodada, selecao_a_id, selecao_b_id, data_hora_utc, estadio, cidade, pais_sede, status) VALUES
('grupo', 'J', 2, 37, 38, '2026-06-21T21:00:00', 'Arrowhead Stadium', 'Kansas City', 'EUA', 'agendado'),
('grupo', 'J', 2, 39, 40, '2026-06-21T18:00:00', 'Mercedes-Benz Stadium', 'Atlanta', 'EUA', 'agendado');

-- Grupo K — 2026-06-22
INSERT OR IGNORE INTO jogos (fase, grupo, rodada, selecao_a_id, selecao_b_id, data_hora_utc, estadio, cidade, pais_sede, status) VALUES
('grupo', 'K', 2, 41, 42, '2026-06-22T21:00:00', 'SoFi Stadium', 'Los Angeles', 'EUA', 'agendado'),
('grupo', 'K', 2, 43, 44, '2026-06-22T18:00:00', 'Levi''s Stadium', 'San Francisco', 'EUA', 'agendado');

-- Grupo L — 2026-06-22
INSERT OR IGNORE INTO jogos (fase, grupo, rodada, selecao_a_id, selecao_b_id, data_hora_utc, estadio, cidade, pais_sede, status) VALUES
('grupo', 'L', 2, 45, 46, '2026-06-22T21:00:00', 'Gillette Stadium', 'Boston', 'EUA', 'agendado'),
('grupo', 'L', 2, 47, 48, '2026-06-22T18:00:00', 'Lincoln Financial Field', 'Filadélfia', 'EUA', 'agendado');

-- ============================================================
-- RODADA 3 (jogos simultâneos por grupo: 18:00 e 21:00 UTC)
-- ============================================================

-- Grupo A — 2026-06-26
-- Rodada 3: time1 vs time3, time2 vs time4
INSERT OR IGNORE INTO jogos (fase, grupo, rodada, selecao_a_id, selecao_b_id, data_hora_utc, estadio, cidade, pais_sede, status) VALUES
('grupo', 'A', 3, 1, 3, '2026-06-26T21:00:00', 'Estadio Akron', 'Guadalajara', 'México', 'agendado'),
('grupo', 'A', 3, 2, 4, '2026-06-26T21:00:00', 'Estadio BBVA', 'Monterrey', 'México', 'agendado');

-- Grupo B — 2026-06-26
INSERT OR IGNORE INTO jogos (fase, grupo, rodada, selecao_a_id, selecao_b_id, data_hora_utc, estadio, cidade, pais_sede, status) VALUES
('grupo', 'B', 3, 5, 7, '2026-06-26T18:00:00', 'BC Place', 'Vancouver', 'Canadá', 'agendado'),
('grupo', 'B', 3, 6, 8, '2026-06-26T18:00:00', 'BMO Field', 'Toronto', 'Canadá', 'agendado');

-- Grupo C — 2026-06-27
INSERT OR IGNORE INTO jogos (fase, grupo, rodada, selecao_a_id, selecao_b_id, data_hora_utc, estadio, cidade, pais_sede, status) VALUES
('grupo', 'C', 3, 9, 11, '2026-06-27T21:00:00', 'MetLife Stadium', 'Nova York', 'EUA', 'agendado'),
('grupo', 'C', 3, 10, 12, '2026-06-27T21:00:00', 'Gillette Stadium', 'Boston', 'EUA', 'agendado');

-- Grupo D — 2026-06-27
INSERT OR IGNORE INTO jogos (fase, grupo, rodada, selecao_a_id, selecao_b_id, data_hora_utc, estadio, cidade, pais_sede, status) VALUES
('grupo', 'D', 3, 13, 15, '2026-06-27T18:00:00', 'AT&T Stadium', 'Dallas', 'EUA', 'agendado'),
('grupo', 'D', 3, 14, 16, '2026-06-27T18:00:00', 'NRG Stadium', 'Houston', 'EUA', 'agendado');

-- Grupo E — 2026-06-28
INSERT OR IGNORE INTO jogos (fase, grupo, rodada, selecao_a_id, selecao_b_id, data_hora_utc, estadio, cidade, pais_sede, status) VALUES
('grupo', 'E', 3, 17, 19, '2026-06-28T21:00:00', 'Lincoln Financial Field', 'Filadélfia', 'EUA', 'agendado'),
('grupo', 'E', 3, 18, 20, '2026-06-28T21:00:00', 'Hard Rock Stadium', 'Miami', 'EUA', 'agendado');

-- Grupo F — 2026-06-28
INSERT OR IGNORE INTO jogos (fase, grupo, rodada, selecao_a_id, selecao_b_id, data_hora_utc, estadio, cidade, pais_sede, status) VALUES
('grupo', 'F', 3, 21, 23, '2026-06-28T18:00:00', 'Mercedes-Benz Stadium', 'Atlanta', 'EUA', 'agendado'),
('grupo', 'F', 3, 22, 24, '2026-06-28T18:00:00', 'MetLife Stadium', 'Nova York', 'EUA', 'agendado');

-- Grupo G — 2026-06-29
INSERT OR IGNORE INTO jogos (fase, grupo, rodada, selecao_a_id, selecao_b_id, data_hora_utc, estadio, cidade, pais_sede, status) VALUES
('grupo', 'G', 3, 25, 27, '2026-06-29T21:00:00', 'SoFi Stadium', 'Los Angeles', 'EUA', 'agendado'),
('grupo', 'G', 3, 26, 28, '2026-06-29T21:00:00', 'Levi''s Stadium', 'San Francisco', 'EUA', 'agendado');

-- Grupo H — 2026-06-29
INSERT OR IGNORE INTO jogos (fase, grupo, rodada, selecao_a_id, selecao_b_id, data_hora_utc, estadio, cidade, pais_sede, status) VALUES
('grupo', 'H', 3, 29, 31, '2026-06-29T18:00:00', 'Arrowhead Stadium', 'Kansas City', 'EUA', 'agendado'),
('grupo', 'H', 3, 30, 32, '2026-06-29T18:00:00', 'AT&T Stadium', 'Dallas', 'EUA', 'agendado');

-- Grupo I — 2026-06-30
INSERT OR IGNORE INTO jogos (fase, grupo, rodada, selecao_a_id, selecao_b_id, data_hora_utc, estadio, cidade, pais_sede, status) VALUES
('grupo', 'I', 3, 33, 35, '2026-06-30T21:00:00', 'Hard Rock Stadium', 'Miami', 'EUA', 'agendado'),
('grupo', 'I', 3, 34, 36, '2026-06-30T21:00:00', 'Mercedes-Benz Stadium', 'Atlanta', 'EUA', 'agendado');

-- Grupo J — 2026-06-30
INSERT OR IGNORE INTO jogos (fase, grupo, rodada, selecao_a_id, selecao_b_id, data_hora_utc, estadio, cidade, pais_sede, status) VALUES
('grupo', 'J', 3, 37, 39, '2026-06-30T18:00:00', 'Lumen Field', 'Seattle', 'EUA', 'agendado'),
('grupo', 'J', 3, 38, 40, '2026-06-30T18:00:00', 'SoFi Stadium', 'Los Angeles', 'EUA', 'agendado');

-- Grupo K — 2026-07-01
INSERT OR IGNORE INTO jogos (fase, grupo, rodada, selecao_a_id, selecao_b_id, data_hora_utc, estadio, cidade, pais_sede, status) VALUES
('grupo', 'K', 3, 41, 43, '2026-07-01T21:00:00', 'Gillette Stadium', 'Boston', 'EUA', 'agendado'),
('grupo', 'K', 3, 42, 44, '2026-07-01T21:00:00', 'Lincoln Financial Field', 'Filadélfia', 'EUA', 'agendado');

-- Grupo L — 2026-07-01
INSERT OR IGNORE INTO jogos (fase, grupo, rodada, selecao_a_id, selecao_b_id, data_hora_utc, estadio, cidade, pais_sede, status) VALUES
('grupo', 'L', 3, 45, 47, '2026-07-01T18:00:00', 'MetLife Stadium', 'Nova York', 'EUA', 'agendado'),
('grupo', 'L', 3, 46, 48, '2026-07-01T18:00:00', 'NRG Stadium', 'Houston', 'EUA', 'agendado');
