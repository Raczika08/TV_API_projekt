class FilmO {
    #id
    #cim
    #ertekeles
    #kep
    #premier
    #mufaj = []
    #tipus
    #nyelv
    #filmHossz
    #leiras
    #megnezendo = false
    constructor(id, cim, ertekeles, kep, premier, mufaj, tipus, nyelv, filmHossz, leiras) {
        this.setId(id)
        this.setCim(cim)
        this.setErtekeles(ertekeles)
        this.setKep(kep)
        this.setPremier(premier)
        this.setMufaj(mufaj)
        this.setTipus(tipus)
        this.setNyelv(nyelv)
        this.setFilmHossz(filmHossz)
        this.setLeiras(leiras)
    }
    setCim(cim) {
        this.#cim = cim
    }
    setPremier(premier) {
        this.#premier = premier
    }
    setTipus(tipus) {
        this.#tipus = tipus
    }
    setNyelv(nyelv) {
        this.#nyelv = nyelv
    }
    setFilmHossz(filmHossz) {
        this.#filmHossz = filmHossz
    }
    setLeiras(leiras) {
        this.#leiras = leiras
    }
    setMufaj(mufaj) {
        this.#mufaj = mufaj
    }
    setMegnezendo() {
        this.#megnezendo = true
    }
    setId(id) {
        this.#id = id
    }
    setErtekeles(ertekeles) {
        this.#ertekeles = ertekeles
    }
    setKep(kep) {
        this.#kep = kep
    }
    getCim() {
        return this.#cim
    }
    getPremier() {
        return this.#premier
    }
    getTipus() {
        return this.#tipus
    }
    getNyelv() {
        return this.#nyelv
    }
    getFilmHossz() {
        return this.#filmHossz
    }
    getLeiras() {
        return this.#leiras
    }
    getMufaj() {
        var er = ""
        for (let i = 0; i < this.#mufaj.length; i++) {
            if (i < this.#mufaj.length - 1) {
                er += this.#mufaj[i] + ", "
            } else {
                er += this.#mufaj[i]
            }
        }
        return er
    }
    getMegnezendo() {
        return this.#megnezendo
    }
    getId() {
        return this.#id
    }
    getErtekeles() {
        return this.#ertekeles
    }
    getKep() {
        return this.#kep
    }
    toString() {
        return this.getId() + "," + this.getCim() + ", " + this.getKep() + ", " + this.getErtekeles() + ", " + this.getFilmHossz() + ", " + this.getLeiras() + ", " + this.getMegnezendo() + ", " + this.getMufaj() + ", " + this.getNyelv() + ", " + this.getPremier() + ", " + this.getTipus()
    }
}