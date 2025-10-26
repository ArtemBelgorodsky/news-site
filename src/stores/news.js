// Хранилище новостей, комментариев и ролей пользователя (Pinia)
// Все данные — мок, без внешних БД. Текст интерфейса на русском.

import { defineStore } from 'pinia';

export const useNewsStore = defineStore('news', {
  // Состояние приложения
  state: () => ({
    // Текущий пользователь: null (гость) или объект {username, role}
    currentUser: null,

    // Мок-пользователи для авторизации
    mockUsers: [
      { username: 'admin', password: 'admin123', role: 'admin' },
      { username: 'user', password: 'user123', role: 'user' },
    ],

    // Мок-новости (расширенный набор для наполненности сайта)
    news: [
      {
        id: 1,
        title: 'Правительство представило новый экономический план',
        content:
          'Сегодня правительство опубликовало комплексный экономический план, направленный на поддержку малого и среднего бизнеса. Программа включает налоговые льготы, субсидии на цифровизацию и обучение сотрудников. Эксперты отмечают, что меры помогут ускорить рост экономики и снизить безработицу.',
        summary:
          'Комплекс мер поддержки МСП: льготы, субсидии, цифровизация и обучение.',
        imageUrl:
          'https://content.ikon.mn/news/2020/2/28/5ec49d_inx960x640_x974.jpg',
        category: 'Политика',
        author: 'Иван Иванов',
        publishDate: '2025-10-25T10:30:00',
        isPublished: true,
        likes: 2,
      },
      {
        id: 2,
        title: 'Российские ИТ‑компании увеличили экспорт сервисов',
        content:
          'Согласно данным отраслевой ассоциации, экспорт ИТ‑сервисов вырос на 18% за последние полгода. Основными драйверами стали облачные решения, кибербезопасность и разработка корпоративного ПО. Компании активно расширяют присутствие на рынках Ближнего Востока и Азии.',
        summary:
          'Рост экспорта ИТ‑сервисов на 18% благодаря облакам, безопасности и корпоративному ПО.',
        imageUrl:
          'https://cdnn21.img.ria.ru/images/07e6/07/04/1800072330_0:125:3072:1853_1920x0_80_0_0_27ab8129d668da8cb7d70f004fa8f9cf.jpg',
        category: 'Технологии',
        author: 'Анна Смирнова',
        publishDate: '2025-10-20T09:10:00',
        isPublished: true,
        likes: 5,
      },
      {
        id: 3,
        title: 'Инфляция замедляется третий месяц подряд',
        content:
          'По данным статистической службы, годовая инфляция замедляется третий месяц подряд и составила 6,1%. Экономисты связывают тенденцию с укреплением рубля и стабилизацией цен на энергоносители.',
        summary:
          'Инфляция 6,1%: укрепление рубля и стабилизация цен на энергоносители.',
        imageUrl:
          'https://avatars.mds.yandex.net/i?id=4483266395c141f6f7b80c8605a3ec8d_l-5311722-images-thumbs&n=13',
        category: 'Экономика',
        author: 'Павел Кузнецов',
        publishDate: '2025-10-18T14:45:00',
        isPublished: true,
        likes: 0,
      },
      {
        id: 4,
        title: 'Новые санкции ЕС против России: влияние на экономику',
        content:
          'Европейский союз ввел новые санкции против российских компаний. Аналитики прогнозируют рост цен на импортные товары и возможные перебои в поставках. Правительство готовит ответные меры для минимизации ущерба.',
        summary:
          'Новые санкции ЕС: рост цен и перебои в поставках. Правительство готовит ответ.',
        imageUrl:
          'https://www.atomic-energy.ru/files/images/2025/01/399851_o.jpeg',
        category: 'Политика',
        author: 'Мария Петрова',
        publishDate: '2025-10-15T12:00:00',
        isPublished: true,
        likes: 8,
      },
      {
        id: 5,
        title: 'ИИ в образовании: революция или угроза?',
        content:
          'Искусственный интеллект все активнее внедряется в образовательные процессы. Эксперты обсуждают преимущества персонализированного обучения и риски потери человеческого фактора. В России запущен пилотный проект в нескольких регионах.',
        summary:
          'ИИ в образовании: персонализация vs. потеря человеческого фактора.',
        imageUrl:
          'https://avatars.dzeninfra.ru/get-zen_doc/271828/pub_66b5c0bb1262ad59deb4fee3_66b5c1031262ad59deb51363/scale_1200',
        category: 'Технологии',
        author: 'Дмитрий Соколов',
        publishDate: '2025-10-12T08:30:00',
        isPublished: true,
        likes: 12,
      },
      {
        id: 6,
        title: 'Курс рубля укрепляется на фоне роста нефтяных цен',
        content:
          'Рубль показал рост по отношению к доллару и евро. Аналитики связывают это с повышением цен на нефть и стабильным спросом на российские энергоносители. Эксперты ожидают дальнейшего укрепления валюты.',
        summary:
          'Рубль растет: нефть дорожает, спрос на энергоносители стабилен.',
        imageUrl:
          'https://vkplay.ru/hotbox/content_files/Stories/2023/11/13/38a3fdef420b422e91b70c30b486169f.jpg',
        category: 'Экономика',
        author: 'Ольга Иванова',
        publishDate: '2025-10-10T16:20:00',
        isPublished: true,
        likes: 3,
      },
      {
        id: 7,
        title: 'Парламент одобрил закон о цифровой трансформации',
        content:
          'Государственная дума приняла закон о цифровой трансформации государственных услуг. Документ предусматривает переход на электронные документы и упрощение бюрократических процедур. Закон вступит в силу с 1 января.',
        summary:
          'Закон о цифровой трансформации: электронные документы и упрощение процедур.',
        imageUrl:
          'https://cdnn21.img.ria.ru/images/07e6/03/0b/1777693486_0:0:2985:1679_1920x1080_80_0_0_6a3db529faf99a1b7e6a52f0c8cb3c83.jpg',
        category: 'Политика',
        author: 'Алексей Новиков',
        publishDate: '2025-10-08T11:15:00',
        isPublished: true,
        likes: 6,
      },
      {
        id: 8,
        title: 'Квантовые компьютеры: прорыв в криптографии',
        content:
          'Ученые добились значительного прогресса в разработке квантовых компьютеров. Новые достижения могут революционизировать криптографию и искусственный интеллект. Российские исследователи участвуют в международных проектах.',
        summary: 'Квантовые компьютеры: революция в криптографии и ИИ.',
        imageUrl:
          'https://img-s-msn-com.akamaized.net/tenant/amp/entityid/AA1BoRSP.img',
        category: 'Технологии',
        author: 'Елена Козлова',
        publishDate: '2025-10-05T14:45:00',
        isPublished: true,
        likes: 15,
      },
      {
        id: 9,
        title: 'Безработица в России снижается до исторического минимума',
        content:
          'По данным Росстата, уровень безработицы в России снизился до 4,2%. Экономисты отмечают рост вакансий в IT-секторе и строительстве. Правительство планирует дальнейшие меры по поддержке занятости.',
        summary: 'Безработица 4,2%: рост вакансий в IT и строительстве.',
        imageUrl:
          'https://avatars.dzeninfra.ru/get-zen_doc/9704999/pub_64246eff7069d942fca75095_642473767069d942fca87fbe/scale_1200',
        category: 'Экономика',
        author: 'Владимир Сергеев',
        publishDate: '2025-10-03T09:00:00',
        isPublished: true,
        likes: 7,
      },
      {
        id: 10,
        title: 'Международный форум по климату собрал лидеров мира',
        content:
          'В Москве прошел международный форум по климатическим изменениям. Лидеры обсудили меры по снижению выбросов и переходу к зеленой энергетике. Россия представила амбициозный план по сокращению углеродного следа.',
        summary: 'Форум по климату: лидеры мира обсуждают зеленую энергетику.',
        imageUrl:
          'https://smartcdn.gprod.postmedia.digital/nationalpost/wp-content/uploads/2021/11/CLIMATE-UN_-1-1.jpg',
        category: 'Политика',
        author: 'Татьяна Морозова',
        publishDate: '2025-10-01T13:30:00',
        isPublished: true,
        likes: 9,
      },
      {
        id: 11,
        title: '5G-сети покрыли 80% территории России',
        content:
          'Операторы связи завершили развертывание 5G-сетей на 80% территории страны. Новые сети обеспечивают высокоскоростной интернет и поддержку IoT-устройств. Эксперты ожидают бурный рост цифровых сервисов.',
        summary: '5G покрытие 80%: высокоскоростной интернет и IoT.',
        imageUrl:
          'https://files.vgtimes.ru/posts/2025-07/thumbs/1751356361_izobrazhenie_2025-07-01_105219832.webp',
        category: 'Технологии',
        author: 'Игорь Волков',
        publishDate: '2025-09-28T10:45:00',
        isPublished: true,
        likes: 11,
      },
      {
        id: 12,
        title: 'Инвестиции в инфраструктуру выросли на 25%',
        content:
          'Объем инвестиций в инфраструктурные проекты увеличился на 25% по сравнению с прошлым годом. Правительство выделило дополнительные средства на строительство дорог и мостов. Экономисты прогнозируют ускорение экономического роста.',
        summary:
          'Инвестиции в инфраструктуру +25%: дороги, мосты, экономический рост.',
        imageUrl:
          'https://avatars.mds.yandex.net/i?id=c22fff87ffb87d38d3508afa4e18596d_l-5643928-images-thumbs&n=13',
        category: 'Экономика',
        author: 'Наталья Лебедева',
        publishDate: '2025-09-25T15:20:00',
        isPublished: true,
        likes: 4,
      },
      {
        id: 13,
        title: 'Выборы в регионах: предварительные итоги',
        content:
          'Завершились выборы губернаторов в нескольких регионах. Явка избирателей превысила ожидания. Политологи анализируют результаты и их влияние на федеральную политику.',
        summary: 'Региональные выборы: высокая явка, анализ результатов.',
        imageUrl:
          'https://cdn.er.ru/media/news/September2022/cqF2dJLMl5qzAPq0fklu.jpg',
        category: 'Политика',
        author: 'Сергей Андреев',
        publishDate: '2025-09-22T17:00:00',
        isPublished: true,
        likes: 5,
      },
      {
        id: 14,
        title: 'Блокчейн-технологии в госуправлении',
        content:
          'Правительство рассматривает внедрение блокчейн-технологий для прозрачности государственных закупок. Пилотные проекты запущены в нескольких министерствах. Эксперты отмечают потенциал для борьбы с коррупцией.',
        summary:
          'Блокчейн в госуправлении: прозрачность закупок и борьба с коррупцией.',
        imageUrl:
          'https://dpo.novsu.ru/upload/iblock/e9f/7vy9ji281llam94vu06g3soo4g9y3du4.jpg',
        category: 'Технологии',
        author: 'Юлия Смирнова',
        publishDate: '2025-09-20T12:10:00',
        isPublished: true,
        likes: 13,
      },
      {
        id: 15,
        title: 'ВВП России вырос на 3,5% в третьем квартале',
        content:
          'Росстат опубликовал данные о росте ВВП на 3,5% в третьем квартале. Основными драйверами стали промышленность и экспорт. Аналитики ожидают сохранение положительной динамики до конца года.',
        summary: 'ВВП +3,5%: промышленность и экспорт обеспечивают рост.',
        imageUrl: 'https://static.tks.ru/_pics/content/_vvp.jpg',
        category: 'Экономика',
        author: 'Андрей Фролов',
        publishDate: '2025-09-18T08:55:00',
        isPublished: true,
        likes: 6,
      },
    ],

    // Мок-комментарии
    comments: [
      {
        id: 101,
        newsId: 1,
        author: 'Петр Петров',
        content:
          'Отличная новость для бизнеса! Интересно, как быстро примут меры.',
        date: '2025-10-25T11:00:00',
        likes: 5,
      },
      {
        id: 102,
        newsId: 1,
        author: 'Елена Сидорова',
        content: 'Поддерживаю. Особенно актуальна цифровизация.',
        date: '2025-10-25T12:20:00',
        likes: 2,
      },
      {
        id: 103,
        newsId: 2,
        author: 'Игорь Николаев',
        content: 'Хороший сигнал для отрасли. Ждем новые вакансии.',
        date: '2025-10-21T08:05:00',
        likes: 1,
      },
    ],

    // Счетчики для генерации новых id
    _nextIds: {
      news: 16,
      comment: 104,
    },
  }),

  // Производные данные (геттеры)
  getters: {
    // Опубликованные новости
    publishedNews(state) {
      return state.news.filter((n) => n.isPublished);
    },

    // Получить новость по id
    getNewsById: (state) => (id) =>
      state.news.find((n) => n.id === Number(id)) || null,

    // Комментарии к новости
    commentsByNewsId: (state) => (newsId) =>
      state.comments
        .filter((c) => c.newsId === Number(newsId))
        .sort((a, b) => new Date(a.date) - new Date(b.date)),

    // Уникальные категории
    categories: (state) =>
      Array.from(new Set(state.news.map((n) => n.category))),

    // Роли/доступ
    isAdmin: (state) => state.currentUser?.role === 'admin',
    isAuthenticated: (state) =>
      state.currentUser?.role === 'user' || state.currentUser?.role === 'admin',

    // Текущий пользователь
    currentUsername: (state) => state.currentUser?.username || null,
  },

  // Действия (мутации и бизнес‑логика)
  actions: {
    // Авторизация пользователя
    login({ username, password }) {
      const user = this.mockUsers.find(
        (u) => u.username === username && u.password === password
      );
      if (!user) {
        throw new Error('Неверный логин или пароль');
      }
      this.currentUser = { username: user.username, role: user.role };
      return user.role;
    },

    // Выход из системы
    logout() {
      this.currentUser = null;
    },

    // Смена роли (для демонстрации, без пароля)
    setRole(role) {
      if (role === null) {
        this.currentUser = null;
      } else if (role === 'user' || role === 'admin') {
        const mockUser = this.mockUsers.find((u) => u.role === role);
        if (mockUser) {
          this.currentUser = {
            username: mockUser.username,
            role: mockUser.role,
          };
        }
      }
    },

    // Добавить новость
    addNews(payload) {
      const id = this._nextIds.news++;
      const now = new Date().toISOString();
      const news = {
        id,
        title: (payload.title || 'Без названия').trim(),
        content: (payload.content || '').trim(),
        summary: (payload.summary || '').trim(),
        imageUrl: payload.imageUrl || '/placeholder-news.svg',
        category: payload.category || 'Общее',
        author: payload.author || 'Администратор',
        publishDate: payload.publishDate || now,
        isPublished: payload.isPublished ?? false,
        likes: payload.likes ?? 0,
      };
      // В начало списка, чтобы новая новость была видна
      this.news.unshift(news);
      return id;
    },

    // Обновить новость
    updateNews(id, patch) {
      const idx = this.news.findIndex((n) => n.id === Number(id));
      if (idx === -1) return false;
      this.news[idx] = { ...this.news[idx], ...patch, id: this.news[idx].id };
      return true;
    },

    // Удалить новость (и ее комментарии)
    deleteNews(id) {
      const nid = Number(id);
      this.news = this.news.filter((n) => n.id !== nid);
      this.comments = this.comments.filter((c) => c.newsId !== nid);
    },

    // Публикация/снять с публикации
    togglePublish(id) {
      const n = this.news.find((n) => n.id === Number(id));
      if (n) n.isPublished = !n.isPublished;
    },

    // Добавить комментарий
    addComment({ newsId, author, content }) {
      if (!this.isAuthenticated) {
        throw new Error(
          'Только авторизованные пользователи могут комментировать'
        );
      }
      const nid = Number(newsId);
      const exists = this.news.some((n) => n.id === nid);
      if (!exists) throw new Error('Новость не найдена');

      const id = this._nextIds.comment++;
      this.comments.push({
        id,
        newsId: nid,
        author: author || 'Пользователь',
        content: (content || '').trim(),
        date: new Date().toISOString(),
        likes: 0,
      });
      return id;
    },

    // Лайкнуть новость
    likeNews(id) {
      if (!this.isAuthenticated) {
        throw new Error(
          'Только авторизованные пользователи могут ставить лайки'
        );
      }
      const n = this.news.find((n) => n.id === Number(id));
      if (n) n.likes = (n.likes || 0) + 1;
    },

    // Лайкнуть комментарий
    likeComment(id) {
      if (!this.isAuthenticated) {
        throw new Error(
          'Только авторизованные пользователи могут ставить лайки'
        );
      }
      const c = this.comments.find((c) => c.id === Number(id));
      if (c) c.likes = (c.likes || 0) + 1;
    },
  },
});
