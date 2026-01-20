// Список всех твоих зданий (твоя база данных)
const locations = {
    "dom-kuptsa": {
        title: "Дом купца Смирнова",
        year: "1882 год",
        image: "https://vsegda-pomnim.com/uploads/posts/2022-04/1649131233_34-vsegda-pomnim-com-p-starinnie-doma-foto-37.jpg",
        history: "Этот дом знаменит своими резными наличниками...",
        next: "stary-teatr", // ссылка на следующее здание
        prev: null,          // предыдущего нет, это начало
        category: "Купеческий маршрут"
    },
    "stary-teatr": {
        title: "Старый Драматический Театр",
        year: "1905 год",
        image: "https://img.freepik.com/free-photo/old-building-with-columns_1127-3134.jpg",
        history: "Первое каменное здание театра в нашем городе...",
        next: null,          // конец маршрута
        prev: "dom-kuptsa",
        category: "Купеческий маршрут"
    }
};

// Функция, которая понимает, какое здание показать
function initPage() {
    // Получаем ID здания из ссылки (например, index.html?id=stary-teatr)
    const urlParams = new URLSearchParams(window.location.search);
    let id = urlParams.get('id') || "dom-kuptsa"; // Если ничего не выбрано, покажем первое

    const data = locations[id];

    if (data) {
        document.getElementById('building-title').innerText = data.title;
        document.getElementById('building-year').innerText = data.year;
        document.getElementById('building-image').src = data.image;
        document.getElementById('building-history').innerHTML = data.history;
        document.getElementById('tour-category').innerText = "Тема: " + data.category;

        // Настраиваем кнопки "Вперед" и "Назад"
        const nextBtn = document.getElementById('next-btn');
        const prevBtn = document.getElementById('prev-btn');

        if (data.next) {
            nextBtn.href = "?id=" + data.next;
        } else {
            nextBtn.style.display = "none"; // Прячем кнопку, если нет следующего
        }

        if (data.prev) {
            prevBtn.href = "?id=" + data.prev;
        } else {
            prevBtn.style.display = "none";
        }
    }
}

window.onload = initPage;