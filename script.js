// ข้อมูลทรัพย์สิน (Property Data) พร้อมตัวอย่างบ้านที่หลากหลายมากขึ้น
const propertiesData = [
    { 
        name: "บ้านเดี่ยว สไตล์โมเดิร์น (หลังใหญ่)", 
        location: "กรุงเทพฯ โซนตะวันออก", 
        price: 9800000, 
        type: "บ้านเดี่ยว", 
        imageUrl: "images.jpeg" 
    },
    { 
        name: "ทาวน์โฮม ใกล้รถไฟฟ้า BTS", 
        location: "นนทบุรี", 
        price: 3200000, 
        type: "ทาวน์โฮม", 
        imageUrl: "town.jpg" 
    },
    { 
        name: "คอนโดหรู วิวแม่น้ำเจ้าพระยา", 
        location: "เจริญนคร", 
        price: 12000000, 
        type: "คอนโด", 
        imageUrl: "condo.jpeg" 
    },
    { 
        name: "วิลล่าพร้อมสระว่ายน้ำส่วนตัว", 
        location: "ภูเก็ต", 
        price: 15000000, 
        type: "วิลล่า", 
        imageUrl: "vil.jpg" 
    },
    { 
        name: "บ้านแฝด ทำเลดี ใกล้ห้างสรรพสินค้า", 
        location: "ปทุมธานี", 
        price: 4900000, 
        type: "บ้านแฝด", 
        imageUrl: "หหห.jpeg" 
    },
    { 
        name: "บ้านเดี่ยวในโครงการหรู", 
        location: "สุขุมวิท 101", 
        price: 25000000, 
        type: "บ้านเดี่ยว", 
        imageUrl: "solo.webp" 
    },
    { 
        name: "คอนโดสตูดิโอ ใกล้ MRT", 
        location: "ลาดพร้าว", 
        price: 2800000, 
        type: "คอนโด", 
        imageUrl: "cc.webp" 
    },
    { 
        name: "ทาวน์โฮม 3 ชั้น ใจกลางเมือง", 
        location: "สาทร", 
        price: 8500000, 
        type: "ทาวน์โฮม", 
        imageUrl: "ban.webp" 
    },
    { 
        name: "บ้านเดี่ยวสไตล์รีสอร์ท", 
        location: "เขาใหญ่", 
        price: 18000000, 
        type: "บ้านเดี่ยว", 
        imageUrl: "banw.webp" 
    },
    { 
        name: "ที่ดินเปล่า พร้อมสร้างบ้าน", 
        location: "เชียงใหม่", 
        price: 6000000, 
        type: "ที่ดิน", 
        imageUrl: "tee.jpg" 
    }
];

// -----------------------------------------------------------
// 1. ตัวแปรอ้างอิง DOM
// -----------------------------------------------------------
// ... (โค้ดส่วนนี้ยังคงเดิม) ...
const propertiesGrid = document.querySelector('.properties-grid');
const searchInput = document.querySelector('.search-bar input'); 
const searchButton = document.querySelector('.search-bar .btn-primary'); 
const typeFilter = document.getElementById('type-filter');
const minPriceInput = document.getElementById('min-price');
const maxPriceInput = document.getElementById('max-price');
const applyFiltersButton = document.getElementById('apply-filters');


// -----------------------------------------------------------
// 2. ฟังก์ชันหลักในการสร้าง HTML Card
// -----------------------------------------------------------
// ... (โค้ดส่วนนี้ยังคงเดิม) ...
function createPropertyCard(property) {
    const card = document.createElement('div');
    card.classList.add('property-card');
    card.innerHTML = `
        <img src="${property.imageUrl}" alt="${property.name}">
        <div class="card-content">
            <h3>${property.name}</h3>
            <p class="location">📍 ${property.location}</p>
            <p class="price">**${property.price.toLocaleString('th-TH')}** บาท</p>
            <a href="#" class="btn-secondary">ดูรายละเอียด</a>
        </div>
    `;
    return card;
}

function displayProperties(properties) {
    propertiesGrid.innerHTML = ''; 
    if (properties.length === 0) {
        propertiesGrid.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; color: #dc3545; padding: 50px;">ไม่พบรายการทรัพย์สินที่ตรงตามเงื่อนไขการค้นหา</p>';
        return;
    }
    properties.forEach(property => {
        propertiesGrid.appendChild(createPropertyCard(property));
    });
}

// -----------------------------------------------------------
// 3. ฟังก์ชันการกรอง (Filter Functions)
// -----------------------------------------------------------
// ... (โค้ดส่วนนี้ยังคงเดิม) ...
function applyAdvancedFilters() {
    const selectedType = typeFilter.value;
    const minPrice = parseFloat(minPriceInput.value) * 1000000 || 0; 
    const maxPrice = parseFloat(maxPriceInput.value) * 1000000 || Infinity;

    let filteredList = propertiesData.filter(property => {
        const typeMatch = selectedType === "" || property.type === selectedType;
        const priceMatch = property.price >= minPrice && property.price <= maxPrice;
        return typeMatch && priceMatch;
    });
    displayProperties(filteredList);
}

function filterTextSearch() {
    const searchTerm = searchInput.value.toLowerCase().trim();

    if (searchTerm) {
        const searchPrice = parseFloat(searchTerm.replace(/,/g, ''));
        const filteredList = propertiesData.filter(property => {
            const nameMatch = property.name.toLowerCase().includes(searchTerm);
            const locationMatch = property.location.toLowerCase().includes(searchTerm);
            const priceMatch = !isNaN(searchPrice) && property.price <= searchPrice;
            
            return nameMatch || locationMatch || priceMatch;
        });
        displayProperties(filteredList);
    } else {
        displayProperties(propertiesData);
    }
}


// -----------------------------------------------------------
// 4. การเริ่มต้นและ Events
// -----------------------------------------------------------
// ... (โค้ดส่วนนี้ยังคงเดิม) ...
window.onload = () => {
    displayProperties(propertiesData);
};
searchButton.addEventListener('click', filterTextSearch);
applyFiltersButton.addEventListener('click', applyAdvancedFilters);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        filterTextSearch();
    }
});