seriesDB = {
   count: 0,
   series: {},
   actors: {},
   genres: [],
   privat: false,
   start: () => {
      seriesDB.count = +prompt("Nechta serial ko'rdingiz?")

      while (seriesDB.count == '' || seriesDB.count == null || isNaN(seriesDB.count)) {
         seriesDB.count = +prompt("Nechta serial ko'rdingiz?")
      }
   },
   ask: () => {
      for (let i = 0; i < 2; i++) {
         let a = prompt("Oxirgi ko'rgan serialingiz?")
         let a1 = +prompt("Nechi baho berasiz?")

         if (a !== null && a1 !== null && a !== '' && a1 !== '') {
            seriesDB.series[a] = a1
         } else {
            i--
         }
      }
   },
   prepair: () => {
      if (seriesDB.count < 5) {
         console.log("Kam serial ko'ribsiz")
      } else if (5 < seriesDB.count < 10) {
         console.log("Siz klassik tomoshabin ekansiz")
      } else if (seriesDB.count > 10) {
         console.log("Siz serailchi zvezda ekansiz")
      }
   },
   showDB: () => {
      if (seriesDB.privat === false) {
         console.log(seriesDB)
      } else {
         console.log("Ma'lumotlar yopiq")
      }
   },
   writeGenres: () => {
      let genres = prompt("Yaxshi ko'rgan janringizni vergul bilan yozing", "")

      while (genres === '' || genres === null) {
         genres = prompt("Yaxshi ko'rgan janringizni vergul bilan yozing", "")
      }
      
      if(genres){
         seriesDB.genres = genres.split(",")
         seriesDB.genres.sort()
      } 
   },
   visibleDB: () => {
      if (seriesDB.privat) {
         seriesDB.privat = false
      } else {
         seriesDB.privat = true
      }
   }
}

seriesDB.start()
seriesDB.ask()
seriesDB.prepair()
seriesDB.showDB()
seriesDB.writeGenres()
seriesDB.visibleDB()

console.log(seriesDB);