// Every character as they appear in their film: id|TMDB image|focus across|zoom|focus down|actor, then zoom, focus down and across for wide frames where a title would show. A last group of three does the same for narrow frames. Each picture was picked by eye.
// Animated characters, and Paddington, have no actor listed because the credit there is a voice.
const FACES={};for(const l of `travis-bickle|5MVSXJieOhbyZudCnV1H4YJpfPV|0.72|1|0.3|Robert De Niro
ellen-ripley|3epzWQQbtQWWY8Lq8tJ0GTrhjls|0.45|1|0.3|Sigourney Weaver
amelie-poulain|9TEUJy5aRP7LaM1LKTfcxVK34JK|0.57|1|0.3|Audrey Tautou
tyler-durden|yrN6gon5NG6t7Lgh05byChFSZem|0.52|1|0.3|Brad Pitt
marge-gunderson|iQbnudkJYO6idijMSoatSPmfjek|0.48|1|0.3|Frances McDormand
jules-winnfield|tfaY1QVIhkr4ft1eUk1UP2ZdfCC|0.76|1|0.3|Samuel L. Jackson
chihiro|6oaL4DP75yABrd5EbC4H2zq5ghc|0.6|1|0.3|
howl|nv5wwZou159v5OC61i4ElR7OqyY|0.48|1|0.3|
ashitaka|qFWHqygVVJ8kbFgJ7qclkWFN71i|0.85|1|0.3|||||1.3|0.1|0.84
chow-mowan|4JevqhhdW38aOUjCvSUDx568Ty2|0.65|1|0.3|Tony Leung Chiu-wai
cop-663|u76U7t1v5pulSr8XOEZ4W41xN1x|0.2|1|0.3|Tony Leung Chiu-wai
jesse|n8BE9xMUixYFs6FZrf1ayDV2HXH|0.68|1|0.3|Ethan Hawke
joel-barish|wPFxLtbVz2NYsm9CQWqJ2qCPLGj|0.76|1|0.3|Jim Carrey
theodore-twombly|sbWZBPSmL7ePJq86u07YJlVohFj|0.46|1|0.3|Joaquin Phoenix
clementine-kruczynski|j6rZkE9ksbMsRhBvk9Az5uBc8LT|0.75|1|0.3|Kate Winslet
lady-bird-mcpherson|b6XrxL6iRfhRn4PrZ4JehrLpgdD|0.8|1|0.3|Saoirse Ronan||||1.1|0.2|0.81
jo-march|20JQJIT39hOsO1a6GMBLHpD73sl|0.36|1|0.3|Saoirse Ronan
andrew-neiman|x9jRnHZlmApkYFMz2mc1E0cfTz9|0.3|1|0.3|Miles Teller
mia-dolan|hRBHmLny8ntncInmzCyREooTlIt|0.38|1.1|0|Emma Stone
amy-dunne|x9ezMgOtDPqHatHDvxEG0ILb6Ie|0.38|1|0.3|Rosamund Pike
robert-graysmith|elzsm8vIpYVh0s6ztFEKElqgXqe|0.78|1|0.3|Jake Gyllenhaal
clarice-starling|5EqT0WyG7yYs8v7GdoS4R9P75Gz|0.65|1|0.3|Jodie Foster
leonard-shelby|v4u9FnSOpLEjPIAhbKClM45LJoJ|0.68|1|0.3|Guy Pearce
cobb|i0gbAhzSwOmGaxehQKcZalKB9Dn|0.5|1.32|0|Leonardo DiCaprio
cooper|5C3RriLKkIAQtQMx85JLtu4rVI2|0.74|1|0.3|Matthew McConaughey
louise-banks|hNCqkXbWd40eftqSdjq8TmV7Mqr|0.62|1|0.3|Amy Adams
neo|fNG7i7RqMErkcqhohV2a6cV1Ehy|0.45|1|0.3|Keanu Reeves
officer-k|5bK9Nywtvtk6vnl6CANjUQbjsN5|0.5|1|0.3|Ryan Gosling
imperator-furiosa|xcq8S44RxINfqHg6zCXmVoYiTC1|0.47|1|0.3|Charlize Theron
sarah-connor|4AzwlyzXAP8VDGAoNKtFaDBqgSn|0.45|1|0.3|Linda Hamilton
marty-mcfly|QCqjm2JMaN6qptzMjmPuWXsMFA|0.5|1|0.3|Michael J. Fox
indiana-jones|f3XrGXd34Ru7o39LUwWvk5igEV7|0.47|1|0.3|Harrison Ford
ellie-sattler|wDdnGC8ZkoriorlNOh0wDcIKSv4|0.4|1|0.3|Laura Dern
samwise-gamgee|jzpRtl1O6kGil2ZdsvlsGUmHBWp|0.45|1|0.3|Sean Astin
eowyn|c1zcZDruzyUSuh22h8U5EiYBwyQ|0.35|1|0.3|Miranda Otto
westley|onACwa3TjpeaY7EVHSZZbeNkd2q|0.62|1|0.3|Cary Elwes
captain-jack-sparrow|rrCc7dONpjAt8N8VO0dGpdIXCVU|0.4|1|0.3|Johnny Depp
maximus|jhk6D8pim3yaByu1801kMoxXFaX|0.55|1|0.3|Russell Crowe
john-wick|ff2ti5DkA9UYLzyqhQfI2kZqEuh|0.5|1|0.3|Keanu Reeves
the-bride|lVy5Zqcty2NfemqKYbVJfdg44rK|0.53|1|0.3|Uma Thurman
john-mcclane|bvk2AAH64lP2YZs02Q3jskfHT8j|0.5|1|0.3|Bruce Willis
ethan-hunt|Y97pZiZIKhT5ZFnfbQbBT3Ht6a|0.5|1|0.3|Tom Cruise
vincent-hanna|44tS393ybVNcDrK3kdm3gHirI92|0.7|1|0.3|Al Pacino
michael-corleone|vynPIdUrgMD6PLh6vi5U3aYOujK|0.68|1|0.3|Al Pacino
henry-hill|tcfWoS3LoYqXMl7VCaWtpKpLItl|0.5|1|0.3|Ray Liotta
the-driver|9ly9pxGwiB6g5lIZXou2HKXl7ua|0.55|1|0.3|Ryan Gosling
anton-chigurh|aFZZrbHkv5j0KxJ2sfRXv9AuyJ3|0.6|1|0.3|Javier Bardem
daniel-plainview|xqZq0MOnIJzjLi0Vz9QhFWI0vi|0.6|1|0.3|Daniel Day-Lewis
the-dude|34IqvvDJF9Y01Sqzi11SHZFzO8M|0.55|1|0.3|Jeff Bridges
m-gustave|xHDynIimfsgj0ZOs0j5ma8v1vmM|0.48|1|0.3|Ralph Fiennes
max-fischer|9jx7eRYZ5HL3rinhJhGKjM67bQl|0.55|1|0.3|Jason Schwartzman
ferris-bueller|uJ4Pbb8bnltzIpc6UzIZP21hrAF|0.5|1|0.3|Matthew Broderick
phil-connors|4zaTJfrbQCdhUirzfcWWVH97h25|0.57|1|0.3|Bill Murray
elle-woods|shTxmoxGE6PMQQjnpgK49hZXLX|0.6|1|0.3|Reese Witherspoon
cher-horowitz|pmE7AXRn2X0PVVHvcZ5uvxJfN2R|0.75|1|0.3|Alicia Silverstone
regina-george|9srF91cNDqIrf2HtyMY4GpCtVms|0.27|1|0.3|Rachel McAdams
miranda-priestly|CpLAfXgSNeNRRbRzPrTuzKmIHO|0.28|1|0.3|Meryl Streep
barbie|1esAE8sLJRWWFsLLeh5r3g2WanI|0.42|1|0.3|Margot Robbie
evelyn-wang|fIwiFha3WPu5nHkBeMQ4GzEk0Hv|0.53|1|0.3|Michelle Yeoh
paddington-brown|kRVUMsXFzhuXjr20JcCGc6TapxA|0.5|1|0.3|
walle|3CvNc04vTwTir5q3LBDuvUb8Ng6|0.45|1|0.3|
remy|qxGmHvmjlBlH5WZOhdHEHAjHaMB|0.5|1|0.3|
carl-fredricksen|7UIP0uLzv5mXNYUasLbjDV6Mawd|0.65|1|0.3|
miguel-rivera|gqk6fLXiJnuHRF3IC2sNAfnRJo6|0.28|1|0.3|
miles-morales|sAP6kdiGyDnxYOTqfgkM07trPRx|0.5|1|0.3|
shrek|40Wtp7kMG6mZ4d5T1jfrd8qrvD4|0.55|1|0.3|
coraline-jones|pB4FUn08MqRgjxIIUVElljpmnt8|0.4|1|0.3|
mima-kirigoe|tSkeqUxitsSpjgjThGh7nimCa1K|0.3|1|0.3|
kaneda|fK40VGYIm7hmKrLJ26fgPQU0qRG|0.5|1|0.3|
bruce-wayne|mY1cGRdH2UA0uDPP8ZdLjAN9N03|0.38|1|0.3|Robert Pattinson
tony-stark|d2Tlb0lCms7Y1VNhWR239Gakjjm|0.5|1|0.3|Robert Downey Jr.
peter-parker|pXzAbaFV8iNtflap5MqSyXcV8Qx|0.6|1|0.3|Tobey Maguire
laurie-strode|s81zSC8AUGsdjxLgpb5ies5m2oo|0.65|1|0.3|Jamie Lee Curtis
sidney-prescott|tdcb0RHusaQxScWORevtKQ0u9NG|0.35|1|0.3|Neve Campbell
dani-ardor|8HNP1MlhsqmsujY5B0RnTlQyfSV|0.5|1|0.3|Florence Pugh
chris-washington|bBQHALHRAaaORlPNXv7fNcRXYdx|0.5|1|0.3|Daniel Kaluuya
jack-torrance|mmd1HnuvAzFc4iuVJcnBrhDNEKr|0.55|1|0.3|Jack Nicholson
rj-macready|add3EGc4JDljt0lTvKjbX760KSJ|0.5|1|0.3|Kurt Russell
thomasin|zi2oYYNSSv7t44iSt5YrxHX9PYs|0.55|1|0.3|Anya Taylor-Joy
kim-kiwoo|hAtRKAi24kw4wyGB2IyvmFdVGHC|0.56|1|0.3|Choi Woo-shik
oh-daesu|hKNGaQFzg4RxyMWIGGnYGW5b2Xh|0.68|1|0.3|Choi Min-sik
sookhee|ICbJ0sTebbjKXVzc3kOiJdicxx|0.6|1|0.3|Kim Tae-ri
marianne|2hpUbVU6jOxf8nnMFopxzzVmxNl|0.5|1|0.3|Noémie Merlant
elizabeth-bennet|x8xlGwqNRtnyMX9hDLnzxzYFy1D|0.4|1|0.3|Keira Knightley
rick-blaine|rrsG3xYrWifoduZtsIZ4ntoDfBY|0.82|1|0.3|Humphrey Bogart||||1|0.3|0.72
norma-desmond|vljrgvuOILOqycL3YRzcjQRxPOm|0.5|1|0.3|Gloria Swanson
the-tramp|ps82zgSDimvlYps6otcMYshrVyS|0.19|1|0.3|Charlie Chaplin
l-b-jefferies|qt01wUC460FCWfogDqe3UO00T3g|0.7|1|0.3|James Stewart
juror-8|oFuAMAoAEQEAs6bD87Q8BxrAgMf|0.46|1|0.3|Henry Fonda
kikuchiyo|qvZ91FwMq6O47VViAr8vZNQz3WI|0.4|1|0.3|Toshirō Mifune
antonius-block|d9VUlRTovsGbwkUjNR2OGOGrQuO|0.25|1|0.3|Max von Sydow
cleo|lCyeC8ROOzrVBJX8HYl8ofAN9qR|0.35|1|0.3|Corinne Marchand
travis-henderson|5G0KD5BmLRY4JikHw41IclaHSnA|0.5|1|0.3|Harry Dean Stanton
hirayama|dDdmbg3Vb80OK7Flh0uipJLyslr|0.65|1|0.3|Koji Yakusho
sophie|79yNDcTqhkQSyXE7T5lM6dP2nBW|0.75|1|0.3|Frankie Corio
julie|4oWU9FPOvjCE85DaHm4vo89Whpz|0.5|1|0.3|Renate Reinsve
nora|wRInyjuLnrU5HcjdVWQ1cJre01W|0.81|1|0.3|Greta Lee
blondie|x4biAVdPVCghBlsVIzB6NmbghIz|0.58|1|0.3|Clint Eastwood
mattie-ross|9qIqrOCIFyL8cWN8C172WOG7NbJ|0.5|1|0.3|Hailee Steinfeld
rancho|6x00zPSgxcndnNvaFHdMtMT5Ytg|0.8|1|0.3|Aamir Khan
geet|WJtnxUbB5kOqD0AfS4viDuHxbC|0.65|1|0.3|Kareena Kapoor Khan
bunny|hvaSiRRM93aCSzTmKlY4sHERL0S|0.42|1|0.3|Ranbir Kapoor
rani|sKaL8AYLaj8nNAwN16x0qg8UiSc|0.6|1|0.3|Kangana Ranaut
ved|5whOSL6mMXYeKsnrSsExOizBS10|0.3|1|0.3|Ranbir Kapoor
murad|envYqk9BomXElkyWqrnncQfzz3c|0.74|1.3|0.25|Ranveer Singh|2.05|0.08|0.74|1.45|0.2|0.66
jai|oCU8EsxFzgwelyMB9EBz5cRpHg4|0.5|1.3|0.3|Amitabh Bachchan
ila|j38iga9NaoxtJjgkiDrL2ZBP9wG|0.55|1|0.3|Nimrat Kaur
velu-naicker|gLPFagMKJaraVUvuWqRtTObSejm|0.6|1|0.3|Kamal Haasan
jessie|ymLQKJBw2NMJy9Zs6bxDyJIdgMs|0.5|1|0.3|Trisha Krishnan
ram|t35gd4Lmw9suAAvTxnh1pMP41Yy|0.62|1|0.3|Vijay Sethupathi||||1.15|0.6|0.7
manik-baasha|7YbyXBV5uBthOEb8ztDBJvAra0S|0.42|1|0.3|Rajinikanth
chitti|3vhq6TXSJy4pcM156hlXDv5hQAI|0.5|1|0.3|Rajinikanth
dilli|5bmoUIisfXEgTPlO9OTnBVA2XWG|0.5|1|0.3|Karthi
agent-vikram|dkIX4dSMuVqjfrPGunBJUR7K3LQ|0.5|1|0.3|Kamal Haasan
pariyan|sX8FMSuzhTxU04suSfev26iKkBj|0.6|1|0.3|Kathir
kabilan|iWZ3WNn6u2WcsCPJPCKGkwBJmyp|0.6|1|0.3|Arya
georgekutty|bDb9Jdfs2307M6KLmnGbv7amhH6|0.72|1|0.3|Mohanlal
saji|lJ3RvIirE2C7gdBKvPRaoQ3iCo2|0.43|2.1|0.27|Soubin Shahir
george-david|yjXvnPPHgMYvmVf2TGShXNKLHTl|0.75|1|0.3|Nivin Pauly
ranga|6WxEPaZGFWmQegUmseoGtlTKtQq|0.5|1|0.3|Fahadh Faasil
amarendra-baahubali|dloH9rPA9YLIx6dRUopXgxt1XN|0.5|1|0.3|Prabhas
komaram-bheem|oToUqKzB2cBm63TbbRi1LvCQMCr|0.5|1|0.3|N.T. Rama Rao Jr.
pushpa-raj|2f9YnS7JKrIqBv7dMQG8sRS2aJv|0.5|1|0.3|Allu Arjun
rocky|n0z49k6qSB9QilogdbMHblUSZxp|0.55|1|0.3|Yash
lieutenant-ram|lejbanVeknfDw2rU7VWfRKqDj0w|0.35|1|0.3|Dulquer Salmaan
vinayak|gyzj63JZnCtL8Jf8V0EjseP6tIn|0.5|1|0.3|Sohum Shah
apu|wadoNHCMPElgYuOqLxqDQqXpTMx|0.35|1|0.3|Subir Banerjee
bhuvan|7B20Afh9z4cYQguTbBbb3cbAK8o|0.48|1|0.3|Aamir Khan`.split('\n')){const[i,p,x,z,y,a,wz,wy,wx,nz,ny,nx]=l.split('|');FACES[i]={p:p+'.jpg',x:+x,z:+z,y:+y,a,w:wz&&{x:+wx,z:+wz,y:+wy},n:nz&&{x:+nx,z:+nz,y:+ny}}}
