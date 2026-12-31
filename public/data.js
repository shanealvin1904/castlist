// Genre codes used for films and characters.
const GENRES={a:'Action',v:'Adventure',n:'Animation',c:'Comedy',k:'Crime',d:'Drama',f:'Fantasy',h:'Horror',m:'Mystery',u:'Music',r:'Romance',s:'Science fiction',t:'Thriller',w:'War',y:'Family',b:'Western',i:'Arthouse',j:'Superhero',o:'Period'};
// One director per line: Director|year+codes Title;...
const FILM_TEXT=`Christopher Nolan|2000mt Memento;2002kt Insomnia;2005ja Batman Begins;2006mdo The Prestige;2008jak The Dark Knight;2010sat Inception;2012ja The Dark Knight Rises;2014svd Interstellar;2017wt Dunkirk;2020sat Tenet;2023do Oppenheimer;2026vao The Odyssey
Quentin Tarantino|1992kt Reservoir Dogs;1994kc Pulp Fiction;1997kt Jackie Brown;2003ak Kill Bill: Vol. 1;2004ak Kill Bill: Vol. 2;2009wa Inglourious Basterds;2012bd Django Unchained;2015bm The Hateful Eight;2019cdo Once Upon a Time… in Hollywood
Martin Scorsese|1976kd Taxi Driver;1980do Raging Bull;1982cd The King of Comedy;1985ct After Hours;1990kd GoodFellas;1995kd Casino;2006kt The Departed;2010tm Shutter Island;2011vy Hugo;2013ckd The Wolf of Wall Street;2019kd The Irishman;2023kdo Killers of the Flower Moon
David Fincher|1995kmt Se7en;1997mt The Game;1999dt Fight Club;2007kmt Zodiac;2010d The Social Network;2011kmt The Girl with the Dragon Tattoo;2014mt Gone Girl;2023tk The Killer
Denis Villeneuve|2010dmi Incendies;2013tmk Prisoners;2013mti Enemy;2015kt Sicario;2016sd Arrival;2017sm Blade Runner 2049;2021sv Dune;2024sva Dune: Part Two
Ridley Scott|1979hs Alien;1982st Blade Runner;1991kd Thelma & Louise;2000ado Gladiator;2012sh Prometheus;2015svd The Martian;2024ao Gladiator II
James Cameron|1984sa The Terminator;1986sa Aliens;1991sa Terminator 2: Judgment Day;1997rdo Titanic;2009sva Avatar;2022sva Avatar: The Way of Water;2025sva Avatar: Fire and Ash
Steven Spielberg|1975ht Jaws;1977sd Close Encounters of the Third Kind;1981va Raiders of the Lost Ark;1982sy E.T. the Extra-Terrestrial;1993sv Jurassic Park;1993wdo Schindler's List;1998wd Saving Private Ryan;2002ckd Catch Me If You Can;2002st Minority Report;2022dy The Fabelmans
Stanley Kubrick|1957wd Paths of Glory;1964cw Dr. Strangelove or: How I Learned to Stop Worrying and Love the Bomb;1968si 2001: A Space Odyssey;1971ks A Clockwork Orange;1975do Barry Lyndon;1980h The Shining;1987wd Full Metal Jacket;1999mdi Eyes Wide Shut
Alfred Hitchcock|1951kt Strangers on a Train;1954mt Rear Window;1958mrt Vertigo;1959tm North by Northwest;1960ht Psycho;1963ht The Birds
Wes Anderson|1998cd Rushmore;2001cd The Royal Tenenbaums;2009nvy Fantastic Mr. Fox;2012cr Moonrise Kingdom;2014cv The Grand Budapest Hotel;2018nv Isle of Dogs;2021cdi The French Dispatch;2023csd Asteroid City;2025ct The Phoenician Scheme
Greta Gerwig|2017cd Lady Bird;2019dro Little Women;2023cf Barbie
Damien Chazelle|2014ud Whiplash;2016ur La La Land;2018do First Man;2022dco Babylon
Bong Joon-ho|2003kmd Memories of Murder;2006hs The Host;2009mkd Mother;2013sa Snowpiercer;2017vsd Okja;2019tcd Parasite;2025sc Mickey 17
Park Chan-wook|2003tma Oldboy;2005tk Lady Vengeance;2016rto The Handmaiden;2022rmk Decision to Leave;2025ctk No Other Choice
Hayao Miyazaki|1984nsv Nausicaä of the Valley of the Wind;1986nvf Castle in the Sky;1988nyf My Neighbor Totoro;1989nyf Kiki's Delivery Service;1992nv Porco Rosso;1997nfv Princess Mononoke;2001nfy Spirited Away;2004nfr Howl's Moving Castle;2008nyf Ponyo;2013ndo The Wind Rises;2023nfd The Boy and the Heron
Isao Takahata|1988nwd Grave of the Fireflies;1991nd Only Yesterday;2013nfd The Tale of the Princess Kaguya
Makoto Shinkai|2007nr 5 Centimeters per Second;2013nr The Garden of Words;2016nrf Your Name.;2019nrf Weathering with You;2022nfv Suzume
Satoshi Kon|1997nht Perfect Blue;2001nrd Millennium Actress;2003ncd Tokyo Godfathers;2006nsm Paprika
Wong Kar-wai|1990rdi Days of Being Wild;1994rci Chungking Express;1995rki Fallen Angels;1997rdi Happy Together;2000rdi In the Mood for Love;2004rsi 2046
Akira Kurosawa|1950kmo Rashomon;1952di Ikiru;1954aod Seven Samurai;1961aoc Yojimbo;1963kt High and Low;1985wdo Ran
Yasujirō Ozu|1949di Late Spring;1953di Tokyo Story;1959ci Good Morning
Hirokazu Kore-eda|2004di Nobody Knows;2008di Still Walking;2013dy Like Father, Like Son;2018dk Shoplifters;2023dm Monster
Andrei Tarkovsky|1972sdi Solaris;1975di Mirror;1979si Stalker
Ingmar Bergman|1957fdi The Seventh Seal;1957di Wild Strawberries;1966dmi Persona
Paul Thomas Anderson|1997dc Boogie Nights;1999di Magnolia;2002rc Punch-Drunk Love;2007dok There Will Be Blood;2012di The Master;2017rdo Phantom Thread;2021rc Licorice Pizza;2025atk One Battle After Another
Joel Coen|1991cdm Barton Fink;1996kc Fargo;1998ck The Big Lebowski;2000cvo O Brother, Where Art Thou?;2007ktb No Country for Old Men;2010bv True Grit;2013dui Inside Llewyn Davis
David Lynch|1977hi Eraserhead;1980dio The Elephant Man;1986mti Blue Velvet;1990rk Wild at Heart;1997mhi Lost Highway;2001mti Mulholland Drive
Yorgos Lanthimos|2009di Dogtooth;2015crs The Lobster;2017hdm The Killing of a Sacred Deer;2018cdo The Favourite;2023csr Poor Things;2024cdi Kinds of Kindness;2025csk Bugonia
Ari Aster|2018hd Hereditary;2019hd Midsommar;2023hci Beau Is Afraid;2025bct Eddington
Robert Eggers|2015ho The Witch;2019hio The Lighthouse;2022avo The Northman;2024hfo Nosferatu
Jordan Peele|2017hm Get Out;2019ht Us;2022hs Nope
John Carpenter|1978h Halloween;1980h The Fog;1982hs The Thing;1988sa They Live
Wes Craven|1984hf A Nightmare on Elm Street;1996hm Scream
Ryan Coogler|2015d Creed;2018jav Black Panther;2025hou Sinners
Robert Zemeckis|1985svc Back to the Future;1988cnm Who Framed Roger Rabbit;1994drc Forrest Gump;2000vd Cast Away
Peter Jackson|2001fva The Lord of the Rings: The Fellowship of the Ring;2002fva The Lord of the Rings: The Two Towers;2003fva The Lord of the Rings: The Return of the King;2012fv The Hobbit: An Unexpected Journey
George Lucas|1973cd American Graffiti;1977sva Star Wars;1999sva Star Wars: Episode I – The Phantom Menace;2005sva Star Wars: Episode III – Revenge of the Sith
Irvin Kershner|1980sva The Empire Strikes Back
Lana Wachowski|1999sa The Matrix;2003sa The Matrix Reloaded;2008av Speed Racer;2012sd Cloud Atlas
George Miller|1981sav Mad Max 2;2015sav Mad Max: Fury Road;2024sav Furiosa: A Mad Max Saga
Francis Ford Coppola|1972kd The Godfather;1974mt The Conversation;1974kd The Godfather Part II;1979wd Apocalypse Now;1992hro Bram Stoker's Dracula
Sofia Coppola|1999dr The Virgin Suicides;2003rd Lost in Translation;2006doc Marie Antoinette;2023rdo Priscilla
Richard Linklater|1993co Dazed and Confused;1995rd Before Sunrise;2003cuy School of Rock;2004rd Before Sunset;2013rd Before Midnight;2014d Boyhood;2023crk Hit Man
Luca Guadagnino|2017rd Call Me by Your Name;2018hm Suspiria;2022rh Bones and All;2024rd Challengers;2024rdi Queer
Céline Sciamma|2019rdo Portrait of a Lady on Fire;2021fdy Petite Maman
Celine Song|2023rd Past Lives;2025rd Materialists
Charlotte Wells|2022di Aftersun
Barry Jenkins|2016rd Moonlight;2018rd If Beale Street Could Talk
Sean Baker|2015cd Tangerine;2017d The Florida Project;2021cd Red Rocket;2024crd Anora
Coralie Fargeat|2024hs The Substance
Emerald Fennell|2020tk Promising Young Woman;2023tc Saltburn;2026rdo "Wuthering Heights"
Daniel Kwan|2016vcf Swiss Army Man;2022svc Everything Everywhere All at Once
Edgar Wright|2004hc Shaun of the Dead;2007ca Hot Fuzz;2010cra Scott Pilgrim vs. the World;2017aku Baby Driver;2021hm Last Night in Soho;2025sa The Running Man
Rian Johnson|2012sat Looper;2017sva Star Wars: The Last Jedi;2019mc Knives Out;2022mc Glass Onion;2025mc Wake Up Dead Man
Guy Ritchie|1998cka Lock, Stock and Two Smoking Barrels;2000ck Snatch;2009amv Sherlock Holmes;2019ck The Gentlemen
Danny Boyle|1996dkc Trainspotting;2002hs 28 Days Later;2007st Sunshine;2008drk Slumdog Millionaire;2025hs 28 Years Later
Michel Gondry|2004rsd Eternal Sunshine of the Spotless Mind
Spike Jonze|1999cf Being John Malkovich;2002cd Adaptation.;2013rsd Her
Jean-Pierre Jeunet|2001rc Amélie
Jean-Luc Godard|1960kri Breathless;1965kri Pierrot le Fou
François Truffaut|1959di The 400 Blows;1962rdi Jules and Jim
Agnès Varda|1962di Cléo from 5 to 7;1985di Vagabond
Federico Fellini|1960dci La Dolce Vita;1963dfi 8½
Vittorio De Sica|1948di Bicycle Thieves
Sergio Leone|1964b A Fistful of Dollars;1966bv The Good, the Bad and the Ugly;1968b Once Upon a Time in the West;1984kd Once Upon a Time in America
Charlie Chaplin|1925cv The Gold Rush;1931cr City Lights;1936cr Modern Times;1940cw The Great Dictator
Billy Wilder|1944kt Double Indemnity;1950dk Sunset Boulevard;1959cr Some Like It Hot;1960cr The Apartment
Michael Curtiz|1942rwd Casablanca
Orson Welles|1941dm Citizen Kane
Fritz Lang|1927si Metropolis;1931kt M
Victor Fleming|1939fvu The Wizard of Oz;1939rdo Gone with the Wind
Frank Capra|1934cr It Happened One Night;1946dfy It's a Wonderful Life
Gene Kelly|1952ucr Singin' in the Rain
Sidney Lumet|1957dk 12 Angry Men;1975kd Dog Day Afternoon;1976dc Network
Miloš Forman|1975d One Flew Over the Cuckoo's Nest;1984duo Amadeus
Brian De Palma|1976h Carrie;1983kd Scarface;1987ko The Untouchables;1996at Mission: Impossible
Jonathan Demme|1991tkh The Silence of the Lambs
Bryan Singer|1995kmt The Usual Suspects;2000jas X-Men
Frank Darabont|1994dk The Shawshank Redemption;1999dfk The Green Mile;2007hs The Mist
Peter Weir|1989d Dead Poets Society;1998cds The Truman Show
Michael Mann|1995kat Heat;2004kt Collateral
Mary Harron|2000hck American Psycho
Richard Kelly|2001smd Donnie Darko
Gus Van Sant|1997d Good Will Hunting
Darren Aronofsky|2000di Requiem for a Dream;2008d The Wrestler;2010htd Black Swan;2022d The Whale
Alfonso Cuarón|2001rd Y Tu Mamá También;2004fvy Harry Potter and the Prisoner of Azkaban;2006sat Children of Men;2013st Gravity;2018di Roma
Guillermo del Toro|2006fwh Pan's Labyrinth;2013sa Pacific Rim;2017rf The Shape of Water;2022nfd Guillermo del Toro's Pinocchio;2025hso Frankenstein
Alejandro González Iñárritu|2000dk Amores Perros;2014cdi Birdman or (The Unexpected Virtue of Ignorance);2015vdo The Revenant
Fernando Meirelles|2002kd City of God
Mathieu Kassovitz|1995dk La Haine
Nicolas Winding Refn|2011kad Drive
Dan Gilroy|2014tk Nightcrawler
Todd Phillips|2009c The Hangover;2019kdt Joker;2024uk Joker: Folie à Deux
Tim Burton|1988cfh Beetlejuice;1990rf Edward Scissorhands;1989ja Batman;2024cfh Beetlejuice Beetlejuice
Matt Reeves|2008hs Cloverfield;2022jkm The Batman
Jon Watts|2017jac Spider-Man: Homecoming;2021jav Spider-Man: No Way Home
Sam Raimi|1981h The Evil Dead;1987hc Evil Dead II;2002ja Spider-Man;2004ja Spider-Man 2
Bob Persichetti|2018njv Spider-Man: Into the Spider-Verse
Joaquim Dos Santos|2023njv Spider-Man: Across the Spider-Verse
Jon Favreau|2003cyf Elf;2008jas Iron Man
Joss Whedon|2012jas The Avengers
Anthony Russo|2014jat Captain America: The Winter Soldier;2018jas Avengers: Infinity War;2019jas Avengers: Endgame
Taika Waititi|2014hc What We Do in the Shadows;2016vcy Hunt for the Wilderpeople;2017jcs Thor: Ragnarok;2019cwd Jojo Rabbit
James Gunn|2014jsc Guardians of the Galaxy;2023jsc Guardians of the Galaxy Vol. 3;2025jas Superman
Shawn Levy|2024jac Deadpool & Wolverine
James Mangold|2017jab Logan;2019do Ford v Ferrari;2024duo A Complete Unknown
Chad Stahelski|2014akt John Wick;2017akt John Wick: Chapter 2;2023akt John Wick: Chapter 4
Christopher McQuarrie|2018at Mission: Impossible – Fallout;2025at Mission: Impossible – The Final Reckoning
Joseph Kosinski|2022ad Top Gun: Maverick;2025ad F1
John McTiernan|1987sah Predator;1988at Die Hard
Martin Campbell|2006at Casino Royale
Sam Mendes|1999dc American Beauty;2012at Skyfall;2019wd 1917
Doug Liman|2002at The Bourne Identity;2014sa Edge of Tomorrow
Christophe Gans|2006hf Silent Hill
James Wan|2004hmt Saw;2013h The Conjuring
Andy Muschietti|2017h It
John Krasinski|2018hst A Quiet Place
Zach Cregger|2022ht Barbarian;2025hm Weapons
Parker Finn|2022h Smile
Oz Perkins|2024hkm Longlegs
Ti West|2022h X;2022hd Pearl
Hideo Nakata|1998hm Ring
Yeon Sang-ho|2016ha Train to Busan
Na Hong-jin|2008kt The Chaser;2016hm The Wailing
Karyn Kusama|2009hc Jennifer's Body
Andrew Fleming|1996hf The Craft
John Lasseter|1995nyv Toy Story;1999nyv Toy Story 2
Andrew Stanton|2003nyv Finding Nemo;2008nsr WALL·E
Brad Bird|1999nsy The Iron Giant;2004nja The Incredibles;2007ncy Ratatouille
Pete Docter|2001nyc Monsters, Inc.;2009nvy Up;2015nyd Inside Out;2020nfd Soul
Lee Unkrich|2010nyv Toy Story 3;2017nyu Coco
Andrew Adamson|2001ncf Shrek;2004ncf Shrek 2
Joel Crawford|2022nvc Puss in Boots: The Last Wish
Chris Sanders|2002nys Lilo & Stitch;2010nvf How to Train Your Dragon;2024nsy The Wild Robot
Roger Allers|1994nyd The Lion King
Henry Selick|1993nfu The Nightmare Before Christmas;2009nfh Coraline
Gints Zilbalodis|2024nvi Flow
Maggie Kang|2025nuf KPop Demon Hunters
Katsuhiro Otomo|1988nsa Akira
Mamoru Oshii|1995nsk Ghost in the Shell
Naoko Yamada|2016nd A Silent Voice
Rob Reiner|1986dv Stand by Me;1987fcr The Princess Bride;1989cr When Harry Met Sally...
John Hughes|1985cd The Breakfast Club;1986c Ferris Bueller's Day Off
Harold Ramis|1993cfr Groundhog Day
Ivan Reitman|1984cfh Ghostbusters
Mark Waters|2004c Mean Girls
Amy Heckerling|1995cr Clueless
Robert Luketic|2001cr Legally Blonde
David Frankel|2006cd The Devil Wears Prada;2026cd The Devil Wears Prada 2
Gil Junger|1999cr 10 Things I Hate About You
Donald Petrie|2003cr How to Lose a Guy in 10 Days
Nick Cassavetes|2004rd The Notebook
Garry Marshall|1990rc Pretty Woman;2001cyr The Princess Diaries
Richard Curtis|2003cr Love Actually;2013rfd About Time
Roger Michell|1999rc Notting Hill
Marc Webb|2009rcd (500) Days of Summer
Joe Wright|2005rdo Pride & Prejudice;2007rdo Atonement
Baz Luhrmann|1996rk Romeo + Juliet;2001ru Moulin Rouge!;2013rdo The Great Gatsby;2022duo Elvis
Emile Ardolino|1987ru Dirty Dancing
Randal Kleiser|1978ucr Grease
Phyllida Lloyd|2008ucr Mamma Mia!
Jim Sharman|1975uch The Rocky Horror Picture Show
Jacques Demy|1964uri The Umbrellas of Cherbourg
Jon M. Chu|2018rc Crazy Rich Asians;2024uf Wicked;2025uf Wicked: For Good
Greg Mottola|2007c Superbad
Olivia Wilde|2019c Booksmart
Emma Seligman|2020ct Shiva Baby;2023c Bottoms
Jonathan Dayton|2006cd Little Miss Sunshine
Paul King|2014yc Paddington;2017yc Paddington 2;2023yuf Wonka
Chris Columbus|1990yc Home Alone;1993cy Mrs. Doubtfire;2001fvy Harry Potter and the Sorcerer's Stone;2002fvy Harry Potter and the Chamber of Secrets
Gore Verbinski|2002hm The Ring;2003vaf Pirates of the Caribbean: The Curse of the Black Pearl;2011nbc Rango
Jared Hess|2004c Napoleon Dynamite;2025vcy A Minecraft Movie
Terry Gilliam|1975cv Monty Python and the Holy Grail;1985scd Brazil;1995sm 12 Monkeys
Ron Howard|2001do A Beautiful Mind
Roman Polanski|1968h Rosemary's Baby;1974km Chinatown
Edward Berger|2022wd All Quiet on the Western Front;2024mt Conclave
Jonathan Glazer|2013shi Under the Skin;2023wdi The Zone of Interest
Brady Corbet|2024do The Brutalist
Jesse Eisenberg|2024cd A Real Pain
Josh Safdie|2017kt Good Time;2019tk Uncut Gems;2025dc Marty Supreme
Chloé Zhao|2020di Nomadland;2025dro Hamnet
Clint Bentley|2025dio Train Dreams
Joachim Trier|2021rcd The Worst Person in the World;2025cd Sentimental Value
Justine Triet|2023kmd Anatomy of a Fall
Ruben Östlund|2022cd Triangle of Sadness
Thomas Vinterberg|2012d The Hunt;2020cd Another Round
Wim Wenders|1984di Paris, Texas;1987rfi Wings of Desire;2023di Perfect Days
Ryusuke Hamaguchi|2021di Drive My Car
Masaki Kobayashi|1962ado Harakiri
Lee Chang-dong|2010di Poetry;2018mdi Burning
Edward Yang|1991kdi A Brighter Summer Day;2000di Yi Yi
Ang Lee|2000avr Crouching Tiger, Hidden Dragon;2005rdb Brokeback Mountain;2012vd Life of Pi
Stephen Chow|2001ca Shaolin Soccer;2004ca Kung Fu Hustle
Abbas Kiarostami|1990di Close-Up;1997di Taste of Cherry
Asghar Farhadi|2011dm A Separation
Béla Tarr|1994di Sátántangó
Chantal Akerman|1975di Jeanne Dielman, 23, quai du Commerce, 1080 Bruxelles
John Cassavetes|1974di A Woman Under the Influence
Noah Baumbach|2012cd Frances Ha;2019dr Marriage Story;2025cd Jay Kelly
Joseph Losey|1963di The Servant
Tom Ford|2009dr A Single Man;2016tk Nocturnal Animals
Rajkumar Hirani|2003cd Munna Bhai M.B.B.S.;2006cd Lage Raho Munna Bhai;2009cd 3 Idiots;2014csd PK;2023cd Dunki
Aamir Khan|2007dy Like Stars on Earth
Ashutosh Gowariker|2001duo Lagaan: Once Upon a Time in India;2004d Swades
Aditya Chopra|1995rcu Dilwale Dulhania Le Jayenge;2008rc Rab Ne Bana Di Jodi
Karan Johar|1998rcu Kuch Kuch Hota Hai;2001dru Kabhi Khushi Kabhie Gham;2016rdu Ae Dil Hai Mushkil
Imtiaz Ali|2007rc Jab We Met;2011rdu Rockstar;2015rd Tamasha;2014rv Highway;2024duo Amar Singh Chamkila
Ayan Mukerji|2009cr Wake Up Sid;2013rcu Yeh Jawaani Hai Deewani
Zoya Akhtar|2011cdv Zindagi Na Milegi Dobara;2015cd Dil Dhadakne Do;2019ud Gully Boy
Farhan Akhtar|2001cdr Dil Chahta Hai;2006akt Don
Vikas Bahl|2013cd Queen
Anurag Kashyap|2009rdi Dev.D;2012ka Gangs of Wasseypur - Part 1;2012ka Gangs of Wasseypur - Part 2
Sriram Raghavan|2015tk Badlapur;2018tkc Andhadhun
Ritesh Batra|2013rd The Lunchbox
Rahi Anil Barve|2018hfo Tumbbad
Aditya Dhar|2019aw Uri: The Surgical Strike;2025atk Dhurandhar
Siddharth Anand|2023at Pathaan
Payal Kapadia|2024dri All We Imagine as Light
Satyajit Ray|1955di Pather Panchali;1964rdi Charulata;1966di The Hero
Guru Dutt|1957dru Pyaasa
Ramesh Sippy|1975avb Sholay
Vidhu Vinod Chopra|2023d 12th Fail
Kiran Rao|2023cd Laapataa Ladies
Mohit Suri|2025rdu Saiyaara
Mani Ratnam|1986rd Mouna Ragam;1987kd Nayakan;1991kad Thalapathi;1992rtd Roja;1995rdw Bombay;1998rtd Dil Se..;2000ruc Alai Payuthey;2002dw A Peck on the Cheek;2004dka Aayutha Ezhuthu;2015rd OK Kanmani;2018kad Chekka Chivantha Vaanam;2022vao Ponniyin Selvan: I;2023vao Ponniyin Selvan: II;2025kad Thug Life
Shankar|1996akd Indian;1999cad Mudhalvan;2005ad Anniyan;2007acr Sivaji: The Boss;2010sar Enthiran;2018sa 2.0
Gautham Vasudev Menon|2003akr Kaakha Kaakha;2006akm Vettaiyaadu Vilaiyaadu;2008drc Vaaranam Aayiram;2010rd Vinnaithaandi Varuvaayaa;2015akr Yennai Arindhaal
Vetrimaaran|2007ad Polladhavan;2011dak Aadukalam;2015kd Visaranai;2018kad Vada Chennai;2019adk Asuran;2023dk Viduthalai: Part I
Lokesh Kanagaraj|2017kt Maanagaram;2019atk Kaithi;2021ak Master;2022atk Vikram;2023ak Leo;2025ak Coolie
Karthik Subbaraj|2012hm Pizza;2014kc Jigarthanda;2019ac Petta;2023akbo Jigarthanda DoubleX;2025ar Retro
Thiagarajan Kumararaja|2010kai Aaranya Kaandam;2019kdi Super Deluxe
C. Prem Kumar|2018rd 96;2024dy Meiyazhagan
Pa. Ranjith|2014dk Madras;2016ak Kabali;2021ado Sarpatta Parambarai;2024avf Thangalaan
Mari Selvaraj|2018d Pariyerum Perumal;2021da Karnan;2023dt Maamannan;2025da Bison Kaalamaadan
Selvaraghavan|2004rd 7G Rainbow Colony;2006kad Pudhupettai;2010vfa Aayirathil Oruvan;2011rd Mayakkam Enna
Bala|2003d Pithamagan;2009d Naan Kadavul
Ram|2013dy Thanga Meenkal
Nelson Dilipkumar|2018ck Kolamaavu Kokila;2021ca Doctor;2023akc Jailer
Atlee|2016akd Theri;2017ad Mersal;2023ak Jawan
Suresh Krissna|1995akd Baasha
Venkat Prabhu|2007cd Chennai 600028;2011kac Mankatha;2021sat Maanaadu;2024as The Greatest of All Time
Vignesh Shivan|2015cak Naanum Rowdydhaan
Pradeep Ranganathan|2022cr Love Today
Ashwath Marimuthu|2020crf Oh My Kadavule;2025cd Dragon
Nithilan Saminathan|2024tkd Maharaja
Rajkumar Periasamy|2024awd Amaran
Abishan Jeevinth|2025cdy Tourist Family
T.J. Gnanavel|2021dk Jai Bhim;2024akd Vettaiyan
Mithran R. Jawahar|2022crd Thiruchitrambalam
Mysskin|2008kmt Anjathe;2013kt Onaayum Aattukkuttiyum;2017kma Thupparivaalan
Karthick Naren|2016kmt Dhuruvangal Pathinaaru
Ram Kumar|2018kmt Ratsasan
S. S. Rajamouli|2009afr Magadheera;2012afr Eega;2015avf Baahubali: The Beginning;2017avf Baahubali 2: The Conclusion;2022avo RRR
Sukumar|2018dao Rangasthalam;2021akd Pushpa: The Rise - Part 1;2024akd Pushpa 2: The Rule
Sandeep Reddy Vanga|2017rd Arjun Reddy;2023akd Animal
Nag Ashwin|2018do Mahanati;2024sav Kalki 2898 AD
Hanu Raghavapudi|2022rdo Sita Ramam
Prashanth Neel|2018akd K.G.F: Chapter 1;2022akd K.G.F: Chapter 2;2023akd Salaar: Part 1 – Ceasefire
Rishab Shetty|2022afd Kantara;2025afo Kantara: A Legend - Chapter 1
Hemanth M. Rao|2016dm Godhi Banna Sadharana Mykattu;2023rdk Sapta Saagaradaache Ello: Side A
Jeethu Joseph|2013tkd Drishyam;2021tkd Drishyam 2;2023d Neru
Alphonse Puthren|2015rc Premam
Anjali Menon|2012cd Ustad Hotel;2014cdr Bangalore Days
Madhu C. Narayanan|2019dcr Kumbalangi Nights
Lijo Jose Pellissery|2017kac Angamaly Diaries;2018cd Ee.Ma.Yau.;2019ait Jallikattu;2022dci Nanpakal Nerathu Mayakkam
Fazil|1993hmc Manichitrathazhu
Dileesh Pothan|2016cd Maheshinte Prathikaaram;2017dk Thondimuthalum Driksakshiyum;2021kd Joji
Chidambaram|2024vtd Manjummel Boys
Jithu Madhavan|2023hc Romancham;2024ca Aavesham
Rahul Sadasivan|2022hd Bhoothakaalam;2024hi Bramayugam
Blessy|2024dv The Goat Life
Girish A.D.|2024cr Premalu
Dominic Arun|2025jfa Lokah Chapter 1: Chandra`;
// Character|film|year|genres|habits|why this part fits
// Habits: H harsh, G generous, R rewatcher, B binger, X every era, W weekends, S few films, O director loyalist, N new releases
const CAST_TEXT=`Travis Bickle|Taxi Driver|1976|kdi|W|Drawn to loners and late nights, and you watch the city closely.
Ellen Ripley|Alien|1979|hsa|S|You keep your head when everything on screen loses its own.
Amélie Poulain|Amélie|2001|rcf|G|You notice small kindnesses that other people walk past.
Tyler Durden|Fight Club|1999|dtk|H|You came to break the rules of the room, not to sit in it.
Marge Gunderson|Fargo|1996|kcd|G|Cheerful on the outside, and you miss nothing.
Jules Winnfield|Pulp Fiction|1994|kc|O|You love good talk almost as much as the trouble it causes.
Chihiro|Spirited Away|2001|nfy|X|You walk into strange worlds and come out braver.
Howl|Howl's Moving Castle|2004|nfr|R|Romantic, restless, and never without a dramatic entrance.
Ashitaka|Princess Mononoke|1997|nfv|G|You look for the good on both sides of a fight.
Chow Mo-wan|In the Mood for Love|2000|rdi|R|You prefer what is left unsaid.
Cop 663|Chungking Express|1994|rci|W|Heartache suits you, as long as the soundtrack is right.
Jesse|Before Sunrise|1995|rd|R|Give you two people talking all night and you are happy.
Joel Barish|Eternal Sunshine of the Spotless Mind|2004|rsd|R|You would keep even the memories that hurt.
Theodore Twombly|Her|2013|rsd|S|Soft-hearted, a little solitary, and curious about tomorrow.
Clementine Kruczynski|Eternal Sunshine of the Spotless Mind|2004|rcs|B|Impulsive picks, strong colours, no apologies.
Lady Bird McPherson|Lady Bird|2017|cd|G|You want a bigger life and you say so out loud.
Jo March|Little Women|2019|dor|O|You would rather write the story than be married off in it.
Andrew Neiman|Whiplash|2014|ud|B|You do not do anything halfway, watching included.
Mia Dolan|La La Land|2016|ur|G|A dreamer who still believes in the big number.
Amy Dunne|Gone Girl|2014|mtk|H|You plan ahead, and you always see the twist first.
Robert Graysmith|Zodiac|2007|kmt|O|Once a mystery has you, sleep can wait.
Clarice Starling|The Silence of the Lambs|1991|tkh|S|You face the dark because someone should.
Leonard Shelby|Memento|2000|mt|R|You keep going back over it, and it keeps changing.
Cobb|Inception|2010|sat|R|A film inside a film inside a film sounds right to you.
Cooper|Interstellar|2014|svd|G|You look up, and you feel it in your chest.
Louise Banks|Arrival|2016|sd|S|Patient, precise, and moved by how things are said.
Neo|The Matrix|1999|sa|B|You suspected there was more, and you went looking.
Officer K|Blade Runner 2049|2017|sdi|S|Quiet, dutiful, and secretly hoping you are special.
Imperator Furiosa|Mad Max: Fury Road|2015|sav|B|Foot down, no small talk, everyone gets out alive.
Sarah Connor|Terminator 2: Judgment Day|1991|sa|H|You prepare for the worst and still save the day.
Marty McFly|Back to the Future|1985|svc|X|Any decade will do, as long as you are home by midnight.
Indiana Jones|Raiders of the Lost Ark|1981|va|X|You dig through old things and call it an adventure.
Ellie Sattler|Jurassic Park|1993|sv|G|Wide-eyed about wonders, clear-eyed about danger.
Samwise Gamgee|The Lord of the Rings: The Fellowship of the Ring|2001|fv|G|Loyal to the end, long runtime and all.
Éowyn|The Lord of the Rings: The Return of the King|2003|fva|R|You were told to sit this one out and did not.
Westley|The Princess Bride|1987|fcr|R|You take romance and swordfights equally seriously.
Captain Jack Sparrow|Pirates of the Caribbean: The Curse of the Black Pearl|2003|vaf|B|No map, no plan, somehow a brilliant night.
Maximus|Gladiator|2000|ado|G|You came for a spectacle and stayed for the honour.
John Wick|John Wick|2014|akt|B|Focused, relentless, and good to dogs.
The Bride|Kill Bill: Vol. 1|2003|ak|O|You have a list, and you are working through it.
John McClane|Die Hard|1988|at|R|You turn up to the same party every year, on purpose.
Ethan Hunt|Mission: Impossible – Fallout|2018|at|B|You keep accepting. One more, then bed.
Vincent Hanna|Heat|1995|kat|O|You respect a professional, whichever side they are on.
Michael Corleone|The Godfather|1972|kd|X|You said you were out. The classics pulled you back in.
Henry Hill|GoodFellas|1990|kd|B|You always wanted the life, and all the films about it.
The Driver|Drive|2011|kad|S|Few words, excellent taste in music.
Anton Chigurh|No Country for Old Men|2007|ktb|H|You decide a film's fate calmly, and rarely in its favour.
Daniel Plainview|There Will Be Blood|2007|dok|H|You are hard to please and proud of it.
The Dude|The Big Lebowski|1998|ck|R|You found what you like and settled into it.
M. Gustave|The Grand Budapest Hotel|2014|cv|O|Standards, manners, and a weakness for symmetry.
Max Fischer|Rushmore|1998|cd|B|You joined every club, and you run most of them.
Ferris Bueller|Ferris Bueller's Day Off|1986|c|W|You make time for fun and look good doing it.
Phil Connors|Groundhog Day|1993|cfr|R|You have seen it before. This time you liked it more.
Elle Woods|Legally Blonde|2001|cr|G|Underestimated, overprepared, kind to everyone.
Cher Horowitz|Clueless|1995|cr|N|You have opinions on everyone's choices, and they help.
Regina George|Mean Girls|2004|c|H|One look from you can end a film's career.
Miranda Priestly|The Devil Wears Prada|2006|cd|H|Half a star. That is all.
Barbie|Barbie|2023|cf|N|Bright on arrival, thinking about death by the second act.
Evelyn Wang|Everything Everywhere All at Once|2022|svc|X|You try every genre at once and it somehow adds up.
Paddington Brown|Paddington 2|2017|yc|G|You look for the best in every film and find it.
WALL·E|WALL·E|2008|nsr|S|You collect small treasures and keep them safe.
Remy|Ratatouille|2007|ncy|O|A refined palate in unlikely company.
Carl Fredricksen|Up|2009|nvy|S|Slow to start, and then you cry in the first ten minutes.
Miguel Rivera|Coco|2017|nyu|G|You follow the music, even when told not to.
Miles Morales|Spider-Man: Into the Spider-Verse|2018|njv|N|You do it your own way, in full colour.
Shrek|Shrek|2001|ncf|R|Grumpy about visitors, soft in the middle.
Coraline Jones|Coraline|2009|nfh|S|You open the little door every single time.
Mima Kirigoe|Perfect Blue|1997|nht|O|You like it when the picture stops being reliable.
Kaneda|Akira|1988|nsa|B|Loud, fast, and gone before the lights change.
Bruce Wayne|The Batman|2022|jkm|W|You do your best thinking in the dark.
Tony Stark|Iron Man|2008|jas|N|Opening night, best seat, running commentary.
Peter Parker|Spider-Man 2|2004|jad|G|You juggle everything and still turn up for people.
Laurie Strode|Halloween|1978|h|S|You notice the shape in the window first.
Sidney Prescott|Scream|1996|hm|R|You know every rule of the genre and survive on it.
Dani Ardor|Midsommar|2019|hd|S|You go through it, and you come out smiling.
Chris Washington|Get Out|2017|hm|N|Your instincts are good. Trust them.
Jack Torrance|The Shining|1980|h|B|You were left alone with a screen for a very long winter.
R.J. MacReady|The Thing|1982|hs|H|You trust nobody, least of all the ratings average.
Thomasin|The Witch|2015|ho|S|You picked the strange path and it suited you.
Kim Ki-woo|Parasite|2019|tcd|N|You always have a plan, and an eye for a good house.
Oh Dae-su|Oldboy|2003|tma|H|You want the truth, whatever it costs you.
Sook-hee|The Handmaiden|2016|rto|O|Sly, loyal, and always one reveal ahead.
Marianne|Portrait of a Lady on Fire|2019|rdo|S|You look at things properly, and for a long time.
Elizabeth Bennet|Pride & Prejudice|2005|rdo|H|Quick to judge, honest enough to change your mind.
Rick Blaine|Casablanca|1942|rwd|X|You say you do not care, then play the song again.
Norma Desmond|Sunset Boulevard|1950|dk|X|You remember when the pictures were big.
The Tramp|City Lights|1931|cr|X|No words needed. You still love where it all began.
L. B. Jefferies|Rear Window|1954|mt|W|You could watch other people's lives all day.
Juror 8|12 Angry Men|1957|dk|G|You give every film a fair hearing before the verdict.
Kikuchiyo|Seven Samurai|1954|aod|X|Big heart, big noise, up for three and a half hours.
Antonius Block|The Seventh Seal|1957|fdi|X|You ask large questions and accept slow answers.
Cléo|Cléo from 5 to 7|1962|di|S|You can find a whole life inside two hours.
Travis Henderson|Paris, Texas|1984|di|S|You wander off, and you come back with something true.
Hirayama|Perfect Days|2023|di|G|You take pleasure in small routines done well.
Sophie|Aftersun|2022|di|R|You keep rewinding for the thing you missed.
Julie|The Worst Person in the World|2021|rcd|N|You are still deciding, and that is the interesting part.
Nora|Past Lives|2023|rd|N|You think often about the lives next door to yours.
Blondie|The Good, the Bad and the Ugly|1966|bv|X|Squint, wait, and let the music do the talking.
Mattie Ross|True Grit|2010|bv|H|Stubborn, exact, and right.
Rancho|3 Idiots|2009|cd|G|You learn because you love it, and it spreads.
Geet|Jab We Met|2007|rc|G|You are your own favourite, and everyone else agrees.
Bunny|Yeh Jawaani Hai Deewani|2013|rcu|W|One more trip, one more song, then maybe home.
Rani|Queen|2013|cd|S|You went alone and had the time of your life.
Ved|Tamasha|2015|rd|R|There is a storyteller under the office shirt.
Murad|Gully Boy|2019|ud|N|You wrote your own way out, one line at a time.
Jai|Sholay|1975|avb|X|Dry jokes, steady hands, a friend for life.
Ila|The Lunchbox|2013|rd|S|You send care out and wait to see what comes back.
Velu Naicker|Nayakan|1987|kd|X|You carry other people's troubles as if they were yours.
Jessie|Vinnaithaandi Varuvaayaa|2010|rd|R|You love deeply and keep everyone guessing.
Ram|96|2018|rd|R|You never deleted the memory, only filed it carefully.
Manik Baasha|Baasha|1995|akd|R|Mild on weekdays. People should not test you.
Chitti|Enthiran|2010|sar|B|You take in films at a speed humans should not.
Dilli|Kaithi|2019|atk|W|One night, one job, and somebody waiting at home.
Agent Vikram|Vikram|2022|atk|O|You were quietly in charge of this the whole time.
Pariyan|Pariyerum Perumal|2018|d|S|Gentle, clear-eyed, and you do not look away.
Kabilan|Sarpatta Parambarai|2021|ado|G|You take the hits and come back for the next round.
Georgekutty|Drishyam|2013|tkd|B|You learned everything from films, and it works.
Saji|Kumbalangi Nights|2019|dcr|G|You hold the household together, tears and all.
George David|Premam|2015|rc|R|You fall for it every time, and every time is new.
Ranga|Aavesham|2024|ca|B|Loud entrance, huge heart, your people come first.
Amarendra Baahubali|Baahubali: The Beginning|2015|avf|G|You like your films enormous and your heroes decent.
Komaram Bheem|RRR|2022|avo|G|Friendship, fire, and no interest in subtlety.
Pushpa Raj|Pushpa: The Rise - Part 1|2021|akd|B|You do not bow to anyone's watchlist.
Rocky|K.G.F: Chapter 1|2018|akd|N|You arrived with one goal and a very good entrance.
Lieutenant Ram|Sita Ramam|2022|rdo|G|You still believe in letters, trains and waiting.
Vinayak|Tumbbad|2018|hfo|H|You go back down there, knowing exactly what is waiting.
Apu|Pather Panchali|1955|di|X|You run through the tall grass just to see the train.
Bhuvan|Lagaan: Once Upon a Time in India|2001|duo|G|You back the long shot and bring the whole village.`;
