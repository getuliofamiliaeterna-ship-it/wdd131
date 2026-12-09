const templos = [
    // ==========================================
    // TEMPLOS DEDICADOS
    // ==========================================

    {
        id: "sao-paulo",
        nome: "Templo de São Paulo Brasil",
        cidade: "São Paulo",
        estado: "SP",
        regiao: "Sudeste",
        situacao: "dedicado",
        anuncio: "1975-03-01",
        inicioConstrucao: "1976-03-20",
        dedicacao: "1978-10-30",
        fonte: "https://www.churchofjesuschrist.org/temples/details/sao-paulo-brazil-temple?lang=por"
    },
    {
        id: "recife",
        nome: "Templo de Recife Brasil",
        cidade: "Recife",
        estado: "PE",
        regiao: "Nordeste",
        situacao: "dedicado",
        anuncio: "1995-01-13",
        inicioConstrucao: "1996-11-15",
        dedicacao: "2000-12-15",
        fonte: "https://www.churchofjesuschrist.org/temples/details/recife-brazil-temple?lang=por"
    },
    {
        id: "porto-alegre",
        nome: "Templo de Porto Alegre Brasil",
        cidade: "Porto Alegre",
        estado: "RS",
        regiao: "Sul",
        situacao: "dedicado",
        anuncio: "1997-09-30",
        inicioConstrucao: "1998-05-02",
        dedicacao: "2000-12-17",
        fonte: "https://www.churchofjesuschrist.org/temples/details/porto-alegre-brazil-temple?lang=por"
    },
    {
        id: "campinas",
        nome: "Templo de Campinas Brasil",
        cidade: "Campinas",
        estado: "SP",
        regiao: "Sudeste",
        situacao: "dedicado",
        anuncio: "1997-04-03",
        inicioConstrucao: "1998-05-01",
        dedicacao: "2002-05-17",
        fonte: "https://www.churchofjesuschrist.org/temples/details/campinas-brazil-temple?lang=por"
    },
    {
        id: "curitiba",
        nome: "Templo de Curitiba Brasil",
        cidade: "Curitiba",
        estado: "PR",
        regiao: "Sul",
        situacao: "dedicado",
        anuncio: "2002-08-23",
        inicioConstrucao: "2005-03-10",
        dedicacao: "2008-06-01",
        fonte: "https://www.churchofjesuschrist.org/temples/details/curitiba-brazil-temple?lang=por"
    },
    {
        id: "manaus",
        nome: "Templo de Manaus Brasil",
        cidade: "Manaus",
        estado: "AM",
        regiao: "Norte",
        situacao: "dedicado",
        anuncio: "2007-05-23",
        inicioConstrucao: "2008-06-20",
        dedicacao: "2012-06-10",
        fonte: "https://www.churchofjesuschrist.org/temples/details/manaus-brazil-temple?lang=por"
    },
    {
        id: "fortaleza",
        nome: "Templo de Fortaleza Brasil",
        cidade: "Fortaleza",
        estado: "CE",
        regiao: "Nordeste",
        situacao: "dedicado",
        anuncio: "2009-10-03",
        inicioConstrucao: "2011-11-15",
        dedicacao: "2019-06-02",
        fonte: "https://www.churchofjesuschrist.org/temples/details/fortaleza-brazil-temple?lang=por"
    },
    {
        id: "rio-de-janeiro",
        nome: "Templo do Rio de Janeiro Brasil",
        cidade: "Rio de Janeiro",
        estado: "RJ",
        regiao: "Sudeste",
        situacao: "dedicado",
        anuncio: "2013-04-06",
        inicioConstrucao: "2017-03-04",
        dedicacao: "2022-05-08",
        fonte: "https://www.churchofjesuschrist.org/temples/details/rio-de-janeiro-brazil-temple?lang=por"
    },
    {
        id: "belem",
        nome: "Templo de Belém Brasil",
        cidade: "Belém",
        estado: "PA",
        regiao: "Norte",
        situacao: "dedicado",
        anuncio: "2016-04-03",
        inicioConstrucao: "2019-08-17",
        dedicacao: "2022-11-20",
        fonte: "https://www.churchofjesuschrist.org/temples/details/belem-brazil-temple?lang=por"
    },
    {
        id: "brasilia",
        nome: "Templo de Brasília Brasil",
        cidade: "Brasília",
        estado: "DF",
        regiao: "Centro-Oeste",
        situacao: "dedicado",
        anuncio: "2017-04-02",
        inicioConstrucao: "2020-09-26",
        dedicacao: "2023-09-17",
        fonte: "https://www.churchofjesuschrist.org/temples/details/brasilia-brazil-temple?lang=por"
    },
    {
        id: "salvador",
        nome: "Templo de Salvador Brasil",
        cidade: "Salvador",
        estado: "BA",
        regiao: "Nordeste",
        situacao: "dedicado",
        anuncio: "2018-10-07",
        inicioConstrucao: "2021-08-07",
        dedicacao: "2024-10-20",
        fonte: "https://www.churchofjesuschrist.org/temples/details/salvador-brazil-temple?lang=por"
    },
    {
        id: "belo-horizonte",
        nome: "Templo de Belo Horizonte Brasil",
        cidade: "Belo Horizonte",
        estado: "MG",
        regiao: "Sudeste",
        situacao: "dedicado",
        anuncio: "2021-04-04",
        inicioConstrucao: "2023-06-17",
        dedicacao: "2026-08-16",
        fonte: "https://www.churchofjesuschrist.org/temples/details/belo-horizonte-brazil-temple?lang=por"
 
            },

    // ==========================================
    // TEMPLOS EM CONSTRUÇÃO
    // ==========================================

    {
        id: "ribeirao-preto",
        nome: "Templo de Ribeirão Preto Brasil",
        cidade: "Ribeirão Preto",
        estado: "SP",
        regiao: "Sudeste",
        situacao: "em-construcao",
        anuncio: "2022-10-02",
        inicioConstrucao: "2024-06-22",
        dedicacao: null,
        fonte: "https://www.churchofjesuschrist.org/temples/details/ribeirao-preto-brazil-temple?lang=por"
    },
    {
        id: "londrina",
        nome: "Templo de Londrina Brasil",
        cidade: "Londrina",
        estado: "PR",
        regiao: "Sul",
        situacao: "em-construcao",
        anuncio: "2022-10-02",
        inicioConstrucao: "2024-08-17",
        dedicacao: null,
        fonte: "https://www.churchofjesuschrist.org/temples/details/londrina-brazil-temple?lang=por"
    },
    {
        id: "natal",
        nome: "Templo de Natal Brasil",
        cidade: "Natal",
        estado: "RN",
        regiao: "Nordeste",
        situacao: "em-construcao",
        anuncio: "2023-04-02",
        inicioConstrucao: "2025-05-17",
        dedicacao: null,
        fonte: "https://www.churchofjesuschrist.org/temples/details/natal-brazil-temple?lang=por"
    },
    {
        id: "joao-pessoa",
        nome: "Templo de João Pessoa Brasil",
        cidade: "João Pessoa",
        estado: "PB",
        regiao: "Nordeste",
        situacao: "em-construcao",
        anuncio: "2023-10-01",
        inicioConstrucao: "2026-01-24",
        dedicacao: null,
        fonte: "https://www.churchofjesuschrist.org/temples/details/joao-pessoa-brazil-temple?lang=por"
    },
    {
        id: "teresina",
        nome: "Templo de Teresina Brasil",
        cidade: "Teresina",
        estado: "PI",
        regiao: "Nordeste",
        situacao: "em-construcao",
        anuncio: "2023-04-02",
        inicioConstrucao: "2026-04-18",
        dedicacao: null,
        fonte: "https://www.churchofjesuschrist.org/temples/details/teresina-brazil-temple?lang=por"
    },
    {
        id: "santos",
        nome: "Templo de Santos Brasil",
        cidade: "Santos",
        estado: "SP",
        regiao: "Sudeste",
        situacao: "em-construcao",
        anuncio: "2022-04-03",
        inicioConstrucao: "2026-08-01",
        dedicacao: null,
        fonte: "https://www.churchofjesuschrist.org/temples/details/santos-brazil-temple?lang=por"
    },
    {
        id: "maceio",
        nome: "Templo de Maceió Brasil",
        cidade: "Maceió",
        estado: "AL",
        regiao: "Nordeste",
        situacao: "em-construcao",
        anuncio: "2022-04-03",
        inicioConstrucao: "2026-10-10",
        dedicacao: null,
        fonte: "https://www.churchofjesuschrist.org/temples/details/maceio-brazil-temple?lang=por"
    
        },

    // ==========================================
    // TEMPLOS ANUNCIADOS
    // ==========================================

    {
        id: "sao-paulo-leste",
        nome: "Templo de São Paulo Leste Brasil",
        cidade: "São Paulo",
        estado: "SP",
        regiao: "Sudeste",
        situacao: "anunciado",
        anuncio: "2020-10-04",
        inicioConstrucao: null,
        dedicacao: null,
        fonte: "https://www.churchofjesuschrist.org/temples/details/sao-paulo-east-brazil-temple?lang=por"
    },
    {
        id: "vitoria",
        nome: "Templo de Vitória Brasil",
        cidade: "Vitória",
        estado: "ES",
        regiao: "Sudeste",
        situacao: "anunciado",
        anuncio: "2021-10-03",
        inicioConstrucao: null,
        dedicacao: null,
        fonte: "https://www.churchofjesuschrist.org/temples/details/vitoria-brazil-temple?lang=por"
    },
    {
        id: "goiania",
        nome: "Templo de Goiânia Brasil",
        cidade: "Goiânia",
        estado: "GO",
        regiao: "Centro-Oeste",
        situacao: "anunciado",
        anuncio: "2023-10-01",
        inicioConstrucao: null,
        dedicacao: null,
        fonte: "https://www.churchofjesuschrist.org/temples/details/goiania-brazil-temple?lang=por"
    },
    {
        id: "florianopolis",
        nome: "Templo de Florianópolis Brasil",
        cidade: "São José",
        estado: "SC",
        regiao: "Sul",
        situacao: "anunciado",
        anuncio: "2024-04-07",
        inicioConstrucao: null,
        dedicacao: null,
        fonte: "https://www.churchofjesuschrist.org/temples/details/florianopolis-brazil-temple?lang=por"
    },
    {
        id: "campo-grande",
        nome: "Templo de Campo Grande Brasil",
        cidade: "Campo Grande",
        estado: "MS",
        regiao: "Centro-Oeste",
        situacao: "anunciado",
        anuncio: "2025-04-06",
        inicioConstrucao: null,
        dedicacao: null,
        fonte: "https://www.churchofjesuschrist.org/temples/details/campo-grande-brazil-temple?lang=por"
    }
];