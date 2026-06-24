export interface CountryNames {
  male: string[];
  female: string[];
  surnames: string[];
}

export const NAMES: Record<number, CountryNames> = {
  1: { // Kenia
    male: [
      'Kipchoge', 'Eliud', 'Kiprop', 'Kipsang', 'Kimeli', 'Kipketer', 'Korir',
      'Cheruiyot', 'Mutai', 'Kosgei', 'Kipruto', 'Kimutai', 'Kiprotich',
      'Kiplagat', 'Kiptanui', 'Kipkirui', 'Kipyego', 'Kirui', 'Koech', 'Mwangi',
      'Kiplimo', 'Kipkoech', 'Kibet', 'Kemei', 'Kiprop', 'Rotich', 'Yego',
      'Biwott', 'Kipngetich', 'Kiprop',
    ],
    female: [
      'Tirunesh', 'Meseret', 'Almaz', 'Genzebe', 'Hellen', 'Vivian', 'Brigid',
      'Mary', 'Margaret', 'Nancy', 'Sharon', 'Faith', 'Beatrice', 'Winny',
      'Edna', 'Joyce', 'Dorcas', 'Purity', 'Agnes', 'Monicah', 'Jane',
      'Caroline', 'Linet', 'Gladys', 'Mercy',
    ],
    surnames: [
      'Kiprop', 'Kipchoge', 'Kipsang', 'Kimeli', 'Kipketer', 'Korir',
      'Cheruiyot', 'Mutai', 'Kosgei', 'Kipruto', 'Kimutai', 'Kiprotich',
      'Kiplagat', 'Kiptanui', 'Bekele', 'Tadese', 'Kipyego', 'Kirui',
      'Koech', 'Biwott', 'Kipkirui', 'Rotich', 'Yego', 'Kipkoech', 'Kibet',
    ],
  },
  2: { // Etiopía
    male: [
      'Haile', 'Kenenisa', 'Tadese', 'Abebe', 'Mamo', 'Miruts', 'Gebre',
      'Belay', 'Assefa', 'Lemma', 'Tesfaye', 'Ayele', 'Berhanu', 'Sisay',
      'Tariku', 'Sileshi', 'Tola', 'Derartu', 'Wude', 'Aman', 'Yigrem',
      'Mekonnen', 'Zersenay', 'Tekle', 'Birhane',
    ],
    female: [
      'Derartu', 'Tirunesh', 'Meseret', 'Genzebe', 'Almaz', 'Mare',
      'Ejegayehu', 'Sentayehu', 'Worknesh', 'Meselech', 'Atsede',
      'Buzunesh', 'Firehiwot', 'Askale', 'Merima', 'Girmawit', 'Yalemzerf',
      'Tigist', 'Ruti', 'Habitam',
    ],
    surnames: [
      'Dibaba', 'Bekele', 'Tadese', 'Gebrselassie', 'Defar', 'Lelisa',
      'Desisa', 'Merga', 'Kebede', 'Wude', 'Aman', 'Tolossa', 'Tola',
      'Molla', 'Lemma', 'Wolde', 'Abera', 'Tadesse', 'Alemu', 'Yimer',
      'Gashaw', 'Melese', 'Debele', 'Admasu',
    ],
  },
  3: { // Uganda
    male: [
      'Joshua', 'Jacob', 'Stephen', 'Moses', 'Abraham', 'Isaac', 'Samuel',
      'David', 'Daniel', 'Joseph', 'Patrick', 'Peter', 'John', 'Paul',
      'Solomon', 'Vincent', 'Edward', 'Richard', 'Charles', 'William',
      'Ronald', 'Geoffrey', 'Thomas', 'Michael', 'Alex',
    ],
    female: [
      'Janet', 'Sarah', 'Grace', 'Ruth', 'Esther', 'Rebecca', 'Alice',
      'Diana', 'Rose', 'Mary', 'Faith', 'Peruth', 'Dorcus', 'Winnie',
      'Margaret', 'Lydia', 'Phyllis', 'Joyce', 'Florence', 'Regina',
    ],
    surnames: [
      'Cheptegei', 'Kiprotich', 'Chemutai', 'Kwizera', 'Muhumuza',
      'Ssenyonga', 'Kizza', 'Nsubuga', 'Ssali', 'Mugisha', 'Tusiime',
      'Nakitto', 'Mbabazi', 'Kato', 'Wasswa', 'Musoke', 'Lubega',
      'Ssemanda', 'Baguma', 'Ndyamuhaki',
    ],
  },
  4: { // Estados Unidos
    male: [
      'Liam', 'Noah', 'Oliver', 'Elijah', 'James', 'William', 'Henry',
      'Lucas', 'Ethan', 'Mason', 'Logan', 'Jacob', 'Michael', 'Alexander',
      'Daniel', 'Matthew', 'Jackson', 'David', 'Samuel', 'Joseph', 'Benjamin',
      'Ryan', 'Nathan', 'Aaron', 'Tyler', 'Kyle', 'Brandon', 'Justin',
    ],
    female: [
      'Emma', 'Olivia', 'Ava', 'Isabella', 'Sophia', 'Mia', 'Charlotte',
      'Amelia', 'Harper', 'Evelyn', 'Abigail', 'Emily', 'Ella', 'Elizabeth',
      'Camila', 'Luna', 'Sofia', 'Avery', 'Mila', 'Aria', 'Scarlett',
      'Penelope', 'Layla', 'Chloe', 'Grace',
    ],
    surnames: [
      'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Davis', 'Miller',
      'Wilson', 'Moore', 'Taylor', 'Anderson', 'Thomas', 'Jackson', 'White',
      'Harris', 'Martin', 'Thompson', 'Garcia', 'Martinez', 'Robinson',
      'Clark', 'Lewis', 'Lee', 'Walker', 'Hall', 'Allen', 'Young', 'King',
    ],
  },
  5: { // Canadá
    male: [
      'Liam', 'Noah', 'Oliver', 'Elijah', 'James', 'Ethan', 'Lucas',
      'Mason', 'Benjamin', 'Jack', 'Thomas', 'William', 'Samuel', 'Alexander',
      'Nathan', 'Ryan', 'Jacob', 'Daniel', 'Matthew', 'Owen',
    ],
    female: [
      'Emma', 'Olivia', 'Charlotte', 'Amelia', 'Sophia', 'Mia', 'Ava',
      'Isabella', 'Evelyn', 'Luna', 'Harper', 'Emily', 'Ella', 'Chloe',
      'Avery', 'Penelope', 'Grace', 'Sofia', 'Aria', 'Ellie',
    ],
    surnames: [
      'Smith', 'Brown', 'Tremblay', 'Martin', 'Roy', 'Wilson', 'MacDonald',
      'Gagnon', 'Taylor', 'Johnson', 'Williams', 'Jones', 'Miller', 'Davis',
      'Anderson', 'Wilson', 'Campbell', 'Leblanc', 'Côté', 'Bouchard',
      'Gauthier', 'Morin', 'Lavoie', 'Fortin', 'Ouellet',
    ],
  },
  6: { // España
    male: [
      'Carlos', 'Miguel', 'Pedro', 'Juan', 'Santiago', 'Mateo', 'Diego',
      'Pablo', 'Daniel', 'Alejandro', 'David', 'Javier', 'Álvaro', 'Manuel',
      'Antonio', 'José', 'Francisco', 'Jesús', 'Rafael', 'Luis', 'Mario',
      'Adrián', 'Hugo', 'Martín', 'Leo',
    ],
    female: [
      'María', 'Ana', 'Laura', 'Carmen', 'Valentina', 'Isabella', 'Camila',
      'Valeria', 'Sofía', 'Lucía', 'Julia', 'Alba', 'Paula', 'Elena',
      'Sara', 'Claudia', 'Marta', 'Irene', 'Rocío', 'Cristina', 'Nerea',
      'Lola', 'Aitana', 'Laia', 'Inés',
    ],
    surnames: [
      'García', 'Rodríguez', 'Martínez', 'López', 'González', 'Fernández',
      'Pérez', 'Sánchez', 'Ramírez', 'Torres', 'Moreno', 'Jiménez', 'Ruiz',
      'Álvarez', 'Romero', 'Navarro', 'Díaz', 'Gil', 'Vázquez', 'Serrano',
      'Blanco', 'Molina', 'Delgado', 'Ortiz', 'Rubio', 'Sanz', 'Lorenzo',
    ],
  },
  7: { // Francia
    male: [
      'Lucas', 'Gabriel', 'Léo', 'Raphaël', 'Louis', 'Arthur', 'Jules',
      'Adam', 'Hugo', 'Nathan', 'Clément', 'Mathis', 'Paul', 'Antoine',
      'Alexandre', 'Thomas', 'Maxime', 'Pierre', 'Nicolas', 'Julien',
      'Baptiste', 'Romain', 'Quentin', 'Florian', 'Damien',
    ],
    female: [
      'Emma', 'Louise', 'Alice', 'Lina', 'Chloé', 'Léa', 'Manon',
      'Rose', 'Anna', 'Mila', 'Eva', 'Camille', 'Sarah', 'Jade',
      'Juliette', 'Zoé', 'Inès', 'Léna', 'Nina', 'Maëlys', 'Ambre',
      'Louna', 'Clara', 'Jeanne', 'Maya',
    ],
    surnames: [
      'Martin', 'Bernard', 'Dubois', 'Thomas', 'Robert', 'Richard', 'Petit',
      'Durand', 'Leroy', 'Moreau', 'Simon', 'Laurent', 'Lefebvre', 'Michel',
      'Garcia', 'David', 'Bertrand', 'Roux', 'Vincent', 'Fournier', 'Morel',
      'Girard', 'André', 'Lefèvre', 'Mercier', 'Dupont', 'Lambert', 'Bonnet',
    ],
  },
  8: { // Italia
    male: [
      'Leonardo', 'Francesco', 'Lorenzo', 'Alessandro', 'Andrea', 'Matteo',
      'Mattia', 'Gabriele', 'Tommaso', 'Riccardo', 'Federico', 'Davide',
      'Marco', 'Luca', 'Giovanni', 'Antonio', 'Giuseppe', 'Paolo', 'Simone',
      'Fabio', 'Roberto', 'Stefano', 'Claudio', 'Michele', 'Vincenzo',
    ],
    female: [
      'Sofia', 'Giulia', 'Aurora', 'Alice', 'Ginevra', 'Emma', 'Giorgia',
      'Beatrice', 'Anna', 'Martina', 'Maria', 'Elena', 'Sara', 'Chiara',
      'Francesca', 'Ilaria', 'Valentina', 'Lucia', 'Camilla', 'Viola',
      'Silvia', 'Federica', 'Elisa', 'Marta', 'Arianna',
    ],
    surnames: [
      'Rossi', 'Russo', 'Ferrari', 'Esposito', 'Bianchi', 'Romano',
      'Colombo', 'Ricci', 'Marino', 'Greco', 'Bruno', 'Gallo', 'Conti',
      'Costa', 'Mancini', 'Barbieri', 'Fontana', 'Rinaldi', 'Caruso',
      'Moretti', 'De Luca', 'Giordano', 'Rizzi', 'Longo', 'Conte',
    ],
  },
  9: { // Alemania
    male: [
      'Noah', 'Ben', 'Paul', 'Leon', 'Finn', 'Luis', 'Felix', 'Lukas',
      'Jonas', 'Maximilian', 'Niklas', 'Tim', 'Julian', 'Moritz', 'Philipp',
      'Alexander', 'Sebastian', 'Christian', 'Jan', 'Michael', 'Daniel',
      'Thomas', 'Andreas', 'Stefan', 'Markus',
    ],
    female: [
      'Emma', 'Mia', 'Hannah', 'Sophie', 'Lisa', 'Lea', 'Lena', 'Anna',
      'Amelie', 'Emilia', 'Lina', 'Lilly', 'Johanna', 'Laura', 'Marie',
      'Julia', 'Sarah', 'Nele', 'Clara', 'Frieda', 'Marlene', 'Ida',
      'Greta', 'Elisa', 'Theresa',
    ],
    surnames: [
      'Müller', 'Schmidt', 'Schneider', 'Fischer', 'Weber', 'Wagner',
      'Becker', 'Hoffmann', 'Schäfer', 'Koch', 'Bauer', 'Richter', 'Klein',
      'Wolf', 'Schröder', 'Neumann', 'Schwarz', 'Zimmermann', 'Braun',
      'Krüger', 'Hofmann', 'Hartmann', 'Lang', 'Werner', 'Krause',
    ],
  },
  10: { // Reino Unido
    male: [
      'Oliver', 'George', 'Harry', 'Noah', 'Jack', 'Charlie', 'Leo',
      'Jacob', 'Freddie', 'Alfie', 'Thomas', 'James', 'William', 'Henry',
      'Oscar', 'Arthur', 'Archie', 'Theo', 'Muhammad', 'Daniel', 'Samuel',
      'Joseph', 'David', 'Michael', 'Alexander',
    ],
    female: [
      'Olivia', 'Amelia', 'Isla', 'Ava', 'Mia', 'Ivy', 'Lily', 'Ella',
      'Freya', 'Charlotte', 'Grace', 'Sophie', 'Emily', 'Evie', 'Ruby',
      'Daisy', 'Alice', 'Florence', 'Sienna', 'Rosie', 'Poppy', 'Elsie',
      'Millie', 'Luna', 'Jessica',
    ],
    surnames: [
      'Smith', 'Jones', 'Williams', 'Brown', 'Taylor', 'Davies', 'Wilson',
      'Evans', 'Thomas', 'Roberts', 'Walker', 'Wright', 'Clark', 'Hall',
      'Green', 'Hill', 'Baker', 'Adams', 'Nelson', 'Carter', 'Mitchell',
      'Morgan', 'Cooper', 'Harrison', 'Reed', 'Cook', 'Phillips', 'Campbell',
    ],
  },
  11: { // Japón
    male: [
      'Hiroshi', 'Takashi', 'Kenji', 'Satoshi', 'Yuki', 'Haruki', 'Rin',
      'Sora', 'Ren', 'Kaito', 'Haruto', 'Yuito', 'Yamato', 'Sōta', 'Itsuki',
      'Minato', 'Riku', 'Hinata', 'Tōma', 'Dai', 'Kazuki', 'Daichi',
      'Shōta', 'Ryō', 'Takahiro',
    ],
    female: [
      'Sakura', 'Yumi', 'Aiko', 'Yuki', 'Hana', 'Hinata', 'Mei', 'Rin',
      'Misaki', 'Saki', 'Yua', 'Mio', 'Riko', 'Ema', 'Yuna', 'Mizuki',
      'Nana', 'Akari', 'Koharu', 'Miyu', 'Haruka', 'Momoka', 'Ayaka',
      'Rei', 'Yoshiko',
    ],
    surnames: [
      'Suzuki', 'Tanaka', 'Takahashi', 'Watanabe', 'Ito', 'Yamamoto',
      'Nakamura', 'Sato', 'Kato', 'Yoshida', 'Yamada', 'Sasaki', 'Yamaguchi',
      'Matsumoto', 'Inoue', 'Kimura', 'Hayashi', 'Shimizu', 'Kobayashi',
      'Abe', 'Mori', 'Ogawa', 'Hashimoto', 'Ishikawa', 'Fujita',
    ],
  },
  12: { // Australia
    male: [
      'Oliver', 'Noah', 'Jack', 'William', 'Leo', 'Charlie', 'Henry',
      'Thomas', 'James', 'Lucas', 'Ethan', 'Mason', 'Alexander', 'Samuel',
      'Daniel', 'Ryan', 'Lachlan', 'Joshua', 'Cooper', 'Riley', 'Toby',
      'Jake', 'Declan', 'Harrison', 'Blake',
    ],
    female: [
      'Charlotte', 'Olivia', 'Ava', 'Mia', 'Amelia', 'Isla', 'Grace',
      'Ella', 'Sophie', 'Chloe', 'Harper', 'Zoe', 'Lily', 'Emily', 'Ruby',
      'Evelyn', 'Sienna', 'Matilda', 'Isabella', 'Evie', 'Mackenzie',
      'Rose', 'Willow', 'Georgia', 'Poppy',
    ],
    surnames: [
      'Smith', 'Jones', 'Williams', 'Brown', 'Wilson', 'Taylor', 'Johnson',
      'White', 'Martin', 'Anderson', 'Thompson', 'Harris', 'Clark', 'Lewis',
      'Walker', 'Hall', 'Allen', 'Young', 'King', 'Wright', 'Scott',
      'Green', 'Baker', 'Adams', 'Mitchell', 'Roberts', 'Turner', 'Phillips',
    ],
  },
  13: { // Argentina
    male: [
      'Mateo', 'Santiago', 'Benicio', 'Lautaro', 'Facundo', 'Ignacio',
      'Bautista', 'Joaquín', 'Maximiliano', 'Bruno', 'Tobías', 'Nicolás',
      'Lucas', 'Felipe', 'Tomás', 'Juan', 'Diego', 'Pablo', 'Martín',
      'Franco', 'Agustín', 'Gonzalo', 'Leandro', 'Gastón', 'Emiliano',
    ],
    female: [
      'Valentina', 'Sofía', 'Candelaria', 'Isabella', 'Catalina', 'Julieta',
      'Martina', 'Lola', 'Emilia', 'Guadalupe', 'Victoria', 'Camila',
      'Luciana', 'Florencia', 'Rocío', 'Agustina', 'María', 'Lucía',
      'Milagros', 'Belén', 'Antonella', 'Micaela', 'Sol', 'Sabrina',
      'Daniela',
    ],
    surnames: [
      'García', 'Rodríguez', 'Martínez', 'López', 'González', 'Fernández',
      'Pérez', 'Sánchez', 'Romero', 'Díaz', 'Torres', 'Álvarez', 'Ruiz',
      'Gómez', 'Silva', 'Vega', 'Castillo', 'Ortiz', 'Morales', 'Ríos',
      'Medina', 'Cruz', 'Flores', 'Acuña', 'Chávez',
    ],
  },
  14: { // Brasil
    male: [
      'Miguel', 'Arthur', 'Davi', 'Gabriel', 'Pedro', 'Lucas', 'Mateus',
      'Bernardo', 'Heitor', 'Enzo', 'Rafael', 'Felipe', 'Guilherme',
      'Gustavo', 'João', 'Samuel', 'Marcos', 'Paulo', 'Carlos', 'Roberto',
      'Fernando', 'Eduardo', 'Bruno', 'Leonardo', 'Vitor',
    ],
    female: [
      'Helena', 'Alice', 'Laura', 'Manuela', 'Valentina', 'Sophia',
      'Isabella', 'Lara', 'Marina', 'Julia', 'Lívia', 'Rafaela', 'Cecília',
      'Beatriz', 'Lorena', 'Gabriela', 'Ana', 'Vitória', 'Camila', 'Leticia',
      'Amanda', 'Bruna', 'Fernanda', 'Natália', 'Patrícia',
    ],
    surnames: [
      'Silva', 'Santos', 'Oliveira', 'Souza', 'Lima', 'Pereira', 'Costa',
      'Ferreira', 'Rodrigues', 'Almeida', 'Nascimento', 'Araújo', 'Ribeiro',
      'Gomes', 'Martins', 'Barbosa', 'Carvalho', 'Rocha', 'Dias', 'Moreira',
      'Cavalcanti', 'Melo', 'Cardoso', 'Teixeira', 'Correia',
    ],
  },
  15: { // México
    male: [
      'Santiago', 'Mateo', 'Emiliano', 'Sebastián', 'Diego', 'Leonardo',
      'Miguel', 'Alejandro', 'Ángel', 'Fernando', 'José', 'Luis', 'Jorge',
      'Carlos', 'Antonio', 'Javier', 'Francisco', 'Juan', 'Manuel', 'Ricardo',
      'Eduardo', 'Pablo', 'Raúl', 'Héctor', 'Vicente',
    ],
    female: [
      'Sofía', 'Valentina', 'Regina', 'Camila', 'Ximena', 'María', 'Ana',
      'Fernanda', 'Valeria', 'Lucía', 'Daniela', 'Alejandra', 'Paola',
      'Gabriela', 'Andrea', 'Carmen', 'Rosa', 'Guadalupe', 'Lupita',
      'Elena', 'Mariana', 'Teresa', 'Isabel', 'Patricia', 'Mónica',
    ],
    surnames: [
      'García', 'Hernández', 'Martínez', 'López', 'González', 'Rodríguez',
      'Pérez', 'Sánchez', 'Ramírez', 'Cruz', 'Flores', 'Morales', 'Vázquez',
      'Jiménez', 'Torres', 'Reyes', 'Gutiérrez', 'Mendoza', 'Aguilar',
      'Castillo', 'Ortega', 'Chávez', 'Medina', 'Ríos', 'Salazar',
    ],
  },
  16: { // Marruecos
    male: [
      'Amine', 'Youssef', 'Omar', 'Hicham', 'Said', 'Rachid', 'Karim',
      'Noureddine', 'Adil', 'Hassan', 'Mohamed', 'Ahmed', 'Ali', 'Hamza',
      'Abdellah', 'Khalid', 'Taoufik', 'Abdelkader', 'Driss', 'Mehdi',
      'Anouar', 'Mourad', 'Ismail', 'Soufiane', 'Yassine',
    ],
    female: [
      'Amina', 'Fatima', 'Khadija', 'Aisha', 'Sanaa', 'Nadia', 'Samira',
      'Hind', 'Mariam', 'Salma', 'Asmae', 'Imane', 'Latifa', 'Zineb',
      'Rachida', 'Kenza', 'Ghita', 'Houda', 'Souad', 'Naima', 'Safae',
      'Manal', 'Laila', 'Nouhaila', 'Hiba',
    ],
    surnames: [
      'El Guerrouj', 'Benslimane', 'Lamrini', 'Ouaziz', 'Hissou', 'Sghir',
      'El Moutawakel', 'Bouhajeb', 'Lazrak', 'El Ghazi', 'Ben Ali',
      'El Khalfaoui', 'El Mourabit', 'Tazi', 'Fikri', 'Amrani', 'Ziani',
      'Bennani', 'Chaoui', 'Jerrari', 'Moumen', 'Belkadi', 'El Fassi',
      'Bouzidi', 'Ouadoud',
    ],
  },
  17: { // Sudáfrica
    male: [
      'Lungile', 'Sipho', 'Thabo', 'Bongani', 'Nkosi', 'Andile', 'Musa',
      'Sizwe', 'Xolani', 'Sibusiso', 'Lwazi', 'Mpho', 'Tshepo', 'Kagiso',
      'Katlego', 'Joe', 'David', 'John', 'Michael', 'Daniel', 'James',
      'Robert', 'William', 'Pieter', 'Hendrik',
    ],
    female: [
      'Nompumelelo', 'Zanele', 'Thandi', 'Nokuthula', 'Sibongile', 'Lindiwe',
      'Phumzile', 'Nosipho', 'Busisiwe', 'Naledi', 'Mpho', 'Puleng',
      'Kefilwe', 'Tshiamo', 'Sarah', 'Elizabeth', 'Margaret', 'Susan',
      'Rachel', 'Martha', 'Anna', 'Catherine', 'Helen', 'Mary', 'Emma',
    ],
    surnames: [
      'Botha', 'Van der Merwe', 'Venter', 'Smit', 'Mokoena', 'Nkosi',
      'Zulu', 'Dlamini', 'Mthembu', 'Khumalo', 'Zondi', 'Ngcobo', 'Mbatha',
      'Mchunu', 'Buthelezi', 'Zuma', 'Masondo', 'Cele', 'Mnguni', 'Gumede',
      'Van Wyk', 'Pretorius', 'De Klerk', 'Coetzee', 'Ferreira',
    ],
  },
  18: { // Nueva Zelanda
    male: [
      'Oliver', 'Jack', 'Noah', 'James', 'William', 'Leo', 'George',
      'Charlie', 'Lucas', 'Henry', 'Thomas', 'Samuel', 'Max', 'Ethan',
      'Alexander', 'Jacob', 'Lachlan', 'Joshua', 'Daniel', 'Toby', 'Flynn',
      'Caleb', 'Blake', 'Riley', 'Aiden',
    ],
    female: [
      'Charlotte', 'Olivia', 'Amelia', 'Isla', 'Mia', 'Ella', 'Grace',
      'Sophie', 'Emily', 'Chloe', 'Harper', 'Ruby', 'Lily', 'Ava', 'Emma',
      'Evelyn', 'Eva', 'Poppy', 'Mackenzie', 'Abigail', 'Zoe', 'Willow',
      'Maia', 'Hazel', 'Aria',
    ],
    surnames: [
      'Smith', 'Jones', 'Williams', 'Brown', 'Taylor', 'Wilson', 'Davies',
      'Evans', 'Thomas', 'Johnson', 'Roberts', 'Walker', 'Wright', 'Clark',
      'Hall', 'Green', 'Harris', 'Martin', 'White', 'Lewis', 'Turner',
      'Scott', 'McCarthy', 'O\'Brien', 'Sullivan',
    ],
  },
  19: { // Países Bajos
    male: [
      'Noah', 'Liam', 'Lucas', 'Finn', 'Levi', 'Sem', 'Thomas', 'Jesse',
      'Daan', 'Jan', 'Willem', 'Piet', 'Hendrik', 'Kees', 'Bram', 'Jasper',
      'Sander', 'Johan', 'Mark', 'Pieter', 'Tim', 'Lars', 'Niels', 'Bas',
      'Boris',
    ],
    female: [
      'Emma', 'Anna', 'Olivia', 'Sophie', 'Lieke', 'Eva', 'Lisa', 'Mila',
      'Sara', 'Lotte', 'Feline', 'Tessa', 'Noor', 'Yara', 'Lina', 'Evi',
      'Roos', 'Fenna', 'Luna', 'Isa', 'Feline', 'Lynn', 'Bo', 'Saar',
      'Julia',
    ],
    surnames: [
      'De Jong', 'Van Dijk', 'Visser', 'Bakker', 'Jansen', 'De Vries',
      'Van den Berg', 'Van Dam', 'Smit', 'Meijer', 'Mulder', 'De Boer',
      'Koster', 'Van Leeuwen', 'Vos', 'Hoekstra', 'Van der Heijden',
      'Dijkstra', 'De Graaf', 'Van der Meer', 'Bos', 'Veenstra', 'Kuiper',
      'Vink', 'De Wit',
    ],
  },
  20: { // Suecia
    male: [
      'Noah', 'Liam', 'Oscar', 'William', 'Elias', 'Lucas', 'Oliver',
      'Hugo', 'Filip', 'Ludvig', 'Axel', 'Erik', 'Karl', 'Gustav',
      'Anders', 'Johan', 'Lars', 'Nils', 'Sven', 'Björn', 'Magnus',
      'Fredrik', 'Henrik', 'Mikael', 'Patrik',
    ],
    female: [
      'Emma', 'Elsa', 'Alice', 'Maja', 'Saga', 'Ella', 'Wilma', 'Olivia',
      'Astrid', 'Lilly', 'Alma', 'Klara', 'Stella', 'Freja', 'Julia',
      'Ebba', 'Tyra', 'Tilda', 'Nora', 'Felicia', 'Ida', 'Sara', 'Linn',
      'Anna', 'Eva',
    ],
    surnames: [
      'Andersson', 'Johansson', 'Karlsson', 'Nilsson', 'Eriksson',
      'Larsson', 'Olsson', 'Persson', 'Svensson', 'Gustafsson', 'Pettersson',
      'Jonsson', 'Lundqvist', 'Bergström', 'Lindberg', 'Lindqvist',
      'Bergqvist', 'Sjöberg', 'Lindgren', 'Mattsson', 'Holm', 'Sandberg',
      'Wallin', 'Norberg', 'Hedlund',
    ],
  },
};

export function getAllSurnames(): string[] {
  const all: string[] = [];
  for (const country of Object.values(NAMES)) {
    for (const s of country.surnames) {
      all.push(s);
    }
  }
  return all;
}

export function getMaleNames(countryId: number): string[] {
  return NAMES[countryId]?.male ?? NAMES[1].male;
}

export function getFemaleNames(countryId: number): string[] {
  return NAMES[countryId]?.female ?? NAMES[1].female;
}

export function getSurnames(countryId: number): string[] {
  return NAMES[countryId]?.surnames ?? NAMES[1].surnames;
}
