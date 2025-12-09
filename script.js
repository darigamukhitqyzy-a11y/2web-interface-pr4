const books = [
    {title: "Абай жолы", author: "М.Әуезов", description: "Кеңестер дәуіріндегі қазақ өмірі", price: 1500},
    {title: "Қан мен тер", author: "Ғ.Мұратбек", description: "Тарихи роман", price: 1200},
    {title: "Бақытты бала", author: "Л.Толстой", description: "Балаларға арналған кітап", price: 800},
    {title: "Аттила", author: "А.Қаныш", description: "Тарихи роман", price: 1700},
    {title: "Еңбек етем", author: "Ж.Баласағұн", description: "Өзін-өзі дамыту кітабы", price: 900},
    {title: "Қыз Жібек", author: "Т.Әзімов", description: "Дәстүрлі қазақ ертегісі", price: 1100},
    {title: "Саналы өмір", author: "А.Құнанбаев", description: "Өмір туралы ойлар", price: 1300},
    {title: "Ана тілі", author: "М.Жұмабаев", description: "Тіл мен әдебиет", price: 1000},
    {title: "Тарихтан тағылым", author: "С.Мұқанов", description: "Тарихи деректер", price: 1500},
    {title: "Жүректен шыққан", author: "О.Бөкей", description: "Психология", price: 950},
    {title: "Алтын кілем", author: "А.Мұхамедханов", description: "Әдеби шығармалар", price: 1100},
    {title: "Болашаққа бастар", author: "Қ.Тоқтаров", description: "Мотивациялық кітап", price: 1250},
    {title: "Өмір сабақтары", author: "Р.Сейтқазы", description: "Өзін-өзі дамыту", price: 900},
    {title: "Дала ертегілері", author: "Е.Бекмаханов", description: "Қазақ ертегілері", price: 1000},
    {title: "Көкпар", author: "С.Сейітов", description: "Спорт тарихы", price: 1400},
];

const booksList = document.getElementById('books-list');
const cartList = document.getElementById('cart-list');
const totalPriceElem = document.getElementById('total-price');
const printButton = document.getElementById('print-button');

let cart = [];

// Кітаптарды көрсету
books.forEach((book, index) => {
    const card = document.createElement('div');
    card.className = 'book-card';
    card.innerHTML = `
        <h3>${book.title}</h3>
        <p><strong>Авторы:</strong> ${book.author}</p>
        <p>${book.description}</p>
        <p><strong>Бағасы:</strong> ${book.price} ₸</p>
        <button onclick="addToCart(${index})">Себетке қосу</button>
    `;
    booksList.appendChild(card);
});

function addToCart(index) {
    cart.push(books[index]);
    updateCart();
}

function updateCart() {
    cartList.innerHTML = '';
    let total = 0;
    cart.forEach((book, i) => {
        const item = document.createElement('div');
        item.textContent = `${book.title} - ${book.price} ₸`;
        cartList.appendChild(item);
        total += book.price;
    });
    totalPriceElem.textContent = `Жалпы: ${total} ₸`;
}

printButton.addEventListener('click', () => {
    const clientName = document.getElementById('client-name').value;
    const clientContact = document.getElementById('client-contact').value;

    if (!clientName || !clientContact || cart.length === 0) {
        alert('Толық мәліметтерді енгізіңіз және тауарды таңдаңыз!');
        return;
    }

    let orderDetails = `Клиент: ${clientName}\nБайланыс: ${clientContact}\n\nТапсырыс:\n`;
    let total = 0;
    cart.forEach(book => {
        orderDetails += `• ${book.title} (${book.author}) - ${book.price} ₸\n`;
        total += book.price;
    });
    orderDetails += `\nЖалпы сома: ${total} ₸`;

    const printWindow = window.open('', '', 'width=600,height=400');
    printWindow.document.write('<pre>' + orderDetails + '</pre>');
    printWindow.print();
    printWindow.close();
});
