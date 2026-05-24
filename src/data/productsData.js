import master_and_margarita from '../media/pics/master_and_margarita.jpg';
import nineteen_eighty_four from '../media/pics/1984.jpg';
import harryPotterFS from '../media/pics/harry_potter_fs.jpg';
import crime_and_punishment from '../media/pics/crime_and_punishment.jpg';
import the_little_prince from '../media/pics/the_little_prince.jpg';
import three_comrades from '../media/pics/three_comrades.jpg';

export const productsData = {
    title: "Каталог книг",
    books: [
        { id: 1,
            name: "Мастер и Маргарита",
            author: "Михаил Булгаков",
            genres: ["все", "классика", "роман", "мистика"],
            image: master_and_margarita,
            price: "450 ₽" },
        { id: 2,
            name: "1984",
            author: "Джордж Оруэлл",
            genres: ["все", "классика", "антиутопия", "роман"],
            image: nineteen_eighty_four,
            price: "390 ₽" },
        { id: 3,
            name: "Гарри Поттер и философский камень",
            author: "Дж.К. Роулинг",
            genres: ["все", "фэнтези", "приключения", "детектив"],
            image: harryPotterFS,
            price: "650 ₽" },
        { id: 4,
            name: "Преступление и наказание",
            author: "Фёдор Достоевский",
            genres: ["все", "классика", "роман", "драма"],
            image: crime_and_punishment,
            price: "500 ₽" },
        { id: 5,
            name: "Маленький принц",
            author: "Антуан де Сент-Экзюпери",
            genres: ["все", "классика", "поэзия"],
            image: the_little_prince,
            price: "350 ₽" },
        { id: 6,
            name: "Три товарища",
            author: "Эрих Мария Ремарк",
            genres: ["все", "классика", "роман", "драма"],
            image: three_comrades,
            price: "480 ₽" }
    ],
    downloadBtnText: "📥 Скачать прайс-лист (PDF)",
    downloadFileContent: "Прайс-лист книжного магазина\n\n1. Мастер и Маргарита - 450₽\n2. 1984 - 390₽\n3. Гарри Поттер - 650₽\n4. Преступление и наказание - 500₽\n5. Маленький принц - 350₽\n6. Три товарища - 480₽",
};