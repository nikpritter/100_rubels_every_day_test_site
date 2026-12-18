/**
 * Спонсорские рекламные блоки для ленты.
 *
 * Как добавить рекламу:
 *   1. Положи баннер/видео в папку ads/ (или укажи абсолютный URL).
 *   2. Добавь объект в массив ниже и выставь enabled: true.
 *   3. position — после какой карточки ленты вставлять (0 = после первой,
 *      то есть между «сегодня» и «вчера»; 1 = после второй и т.д.).
 *
 * Поля:
 *   id       — уникальный идентификатор (для data-ad-id)
 *   enabled  — true/false; пока false — блок не показывается
 *   position — индекс карточки, после которой вставить
 *   type     — 'banner' | 'video'
 *   title    — заголовок
 *   subtitle — подзаголовок (опционально)
 *   image    — путь к картинке для banner
 *   video    — путь к mp4 для video
 *   poster   — превью для video (опционально)
 *   href     — ссылка, куда ведёт клик (открывается в новой вкладке)
 *   sponsor  — подпись «Спонсор: ...»
 *   erid     — маркировка рекламы (если требуется)
 */
window.INVESTUDENT_ADS = [
  // Пример-заглушка. Включи enabled: true и подставь свои данные,
  // когда появится реальный спонсор.
  {
    id: 'investudent',
    enabled: true,
    position: 0,
    type: 'banner',
    title: 'ИНВЕстУДЕНТ',
    subtitle: 'инвеСТудент',
    image: 'banner.jpg',
    href: 'https://nikpritter.github.io/100_rubels_every_day_site/',
    sponsor: 'inveSTudent',
    erid: ''
  }
];
