// Данные туров. Владелец сможет править это поле в админке.
window.RAWDAH = {
  wa: "966544120269",
  tg: "https://t.me/Rawdah_tour",
  ig: "https://instagram.com/rawdah_tour",
  routes: {
    uae: { name: "Через ОАЭ (Дубай)", from: "Махачкала" },
    jordan: { name: "Через Иорданию (Акаба)", from: "Махачкала" },
    moscow: { name: "Из Москвы, через Бахрейн", from: "Москва" }
  },
  tours: [
    { id: "t1", route: "uae", m: 12, dates: "14–30 декабря", short: "14–30 дек", cls: "эконом", price: 75000, now: true },
    { id: "t2", route: "uae", m: 12, dates: "21 декабря – 3 января", short: "21 дек – 3 янв", cls: "эконом", price: 85000 },
    { id: "t3", route: "uae", m: 1, dates: "4–16 января", short: "4–16 янв", cls: "стандарт", price: 115000,
      d: { way: "Махачкала → Дубай → Джидда (самолёт), Джидда → Медина (скорый поезд)", med: [6, "Tariq Quba", "13 мин пешком до мечети Пророка ﷺ"], mek: [6, "Mathaba Hotel", "10 мин пешком до Харама"] } },
    { id: "t4", route: "uae", m: 1, dates: "10–30 января", short: "10–30 янв", cls: "эконом", price: 85000,
      d: { way: "Махачкала → Дубай (самолёт), Дубай → Медина (автобус)", med: [9, "Tariq Quba"], mek: [9, "Mathaba Hotel"] } },
    { id: "t5", route: "uae", m: 1, dates: "21 января – 6 февраля", short: "21 янв – 6 фев", cls: "эконом", price: 85000,
      d: { way: "Махачкала → Дубай (самолёт), Дубай → Медина (автобус)", med: [7, "Tariq Quba"], mek: [7, "Mathaba Hotel"] } },
    { id: "t6", route: "uae", m: 2, dates: "24 февраля – 11 марта", short: "24 фев – 11 мар", cls: "стандарт", price: 158000, ramadan: "середина и конец Рамадана" },
    { id: "t7", route: "jordan", m: 1, dates: "31 января – 14 февраля", short: "31 янв – 14 фев", cls: "эконом", price: 95000, ramadan: "начало Рамадана" },
    { id: "t8", route: "jordan", m: 2, dates: "14–28 февраля", short: "14–28 фев", cls: "эконом", price: 105000, ramadan: "середина Рамадана" },
    { id: "t9", route: "jordan", m: 2, dates: "28 февраля – 14 марта", short: "28 фев – 14 мар", cls: "эконом", price: 115000, ramadan: "конец Рамадана" },
    { id: "t10", route: "jordan", m: 3, dates: "14–28 марта", short: "14–28 мар", cls: "эконом", price: 95000 },
    { id: "t11", route: "moscow", m: 2, dates: "10 февраля – 11 марта", short: "10 фев – 11 мар", cls: "стандарт", price: 140000, ramadan: "весь Рамадан" },
    { id: "t12", route: "moscow", m: 2, dates: "27 февраля – 10 марта", short: "27 фев – 10 мар", cls: "стандарт", price: 132000, ramadan: "конец Рамадана" }
  ]
};
