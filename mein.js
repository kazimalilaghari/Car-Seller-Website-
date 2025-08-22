const cars = [
    {
        id: 1,
        make: "BMW",
        model: "M4 Competition",
        year: 2022,
        price: 78500,
        fuel: "Petrol",
        transmission: "Automatic",
        mileage: 12000,
        image: "BMW M4 Competition.jpg",
        description: "The BMW M4 Competition combines high-performance engineering with luxury features. With a turbocharged engine producing 503 horsepower, this car delivers exhilarating acceleration and precise handling."
    },
    {
        id: 2,
        make: "Audi",
        model: "RS7 Sportback",
        year: 2025,
        price: 119900,
        fuel: "Petrol",
        transmission: "Automatic",
        mileage: 8500,
        image: "Audi RS7 Sportback.jpg",
        description: "The Audi RS7 Sportback offers a perfect blend of performance, luxury, and practicality. Its sleek four-door coupe design hides a monstrous 591 horsepower engine that can accelerate from 0-60 mph in just 3.5 seconds."
    },
    {
        id: 3,
        make: "Mercedes",
        model: "AMG GT",
        year: 2020,
        price: 157900,
        fuel: "Petrol",
        transmission: "Automatic",
        mileage: 15200,
        image: "Mercedes AMG GT.jpg",
        description: "The Mercedes-AMG GT is a handcrafted high-performance sports car that delivers exceptional driving dynamics. With its front-mid engine layout and transaxle, it achieves perfect weight distribution for optimal handling."
    },
    {
        id: 4,
        make: "Porsche",
        model: "911 Carrera",
        year: 2022,
        price: 113000,
        fuel: "Petrol",
        transmission: "Automatic",
        mileage: 5000,
        image: "2022-porsche-911-gts-4.jpg",
        description: "The Porsche 911 Carrera represents the perfect balance of performance and daily usability. With its iconic design and rear-engine layout, it continues to be the benchmark for sports cars worldwide."
    },
    {
        id: 5,
        make: "BMW",
        model: "X5 M",
        year: 2021,
        price: 89500,
        fuel: "Petrol",
        transmission: "Automatic",
        mileage: 18000,
        image: "bmw-x5-m-series-8.jpg",
        description: "The BMW X5 M is a high-performance SUV that doesn't compromise on luxury or practicality. With its powerful V8 engine and advanced all-wheel drive system, it delivers sports car performance in an SUV package."
    },
    {
        id: 6,
        make: "Audi",
        model: "e-tron GT",
        year: 2022,
        price: 105000,
        fuel: "Electric",
        transmission: "Automatic",
        mileage: 3000,
        image: "asapthe-audi-e-tron-26.jpg",
        description: "The Audi e-tron GT is a fully electric grand tourer that combines stunning design with impressive performance. With its 637 horsepower in RS trim, it can accelerate from 0-60 mph in just 3.1 seconds while offering zero emissions driving."
    }
];

// DOM Elements
const carsContainer = document.getElementById('cars-container');
const modal = document.getElementById('car-modal');
const modalContent = document.getElementById('modal-content');
const closeModal = document.getElementById('close-modal');
const mobileMenu = document.querySelector('.mobile-menu');
const navLinks = document.querySelector('.nav-links');
const makeFilter = document.getElementById('make');
const modelFilter = document.getElementById('model');
const priceFilter = document.getElementById('price');
const searchFilter = document.getElementById('search');
const newsletterForm = document.getElementById('newsletter-form');

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    displayCars(cars);
    setupEventListeners();
});

// Display cars in the grid
function displayCars(carsToDisplay) {
    carsContainer.innerHTML = '';
    
    if (carsToDisplay.length === 0) {
        carsContainer.innerHTML = '<p class="no-results">No cars match your search criteria. Please try different filters.</p>';
        return;
    }
    
    carsToDisplay.forEach(car => {
        const carCard = document.createElement('div');
        carCard.className = 'car-card';
        carCard.innerHTML = `
            <img src="${car.image}" alt="${car.make} ${car.model}" class="car-image">
            <div class="car-details">
                <h3>${car.make} ${car.model}</h3>
                <div class="car-specs">
                    <span><i class="fas fa-calendar-alt"></i> ${car.year}</span>
                    <span><i class="fas fa-gas-pump"></i> ${car.fuel}</span>
                    <span><i class="fas fa-road"></i> ${car.mileage.toLocaleString()} mi</span>
                </div>
                <div class="car-price">$${car.price.toLocaleString()}</div>
                <button class="btn view-details" data-id="${car.id}">View Details</button>
            </div>
        `;
        carsContainer.appendChild(carCard);
    });
    
    // Add event listeners to view details buttons
    document.querySelectorAll('.view-details').forEach(button => {
        button.addEventListener('click', function() {
            const carId = parseInt(this.getAttribute('data-id'));
            showCarDetails(carId);
        });
    });
}

// Show car details in modal
function showCarDetails(carId) {
    const car = cars.find(c => c.id === carId);
    if (car) {
        modalContent.innerHTML = `
            <div>
                <img src="${car.image}" alt="${car.make} ${car.model}" style="width: 100%; border-radius: 8px;">
            </div>
            <div>
                <h2>${car.make} ${car.model} ${car.year}</h2>
                <div class="car-price">$${car.price.toLocaleString()}</div>
                <p>${car.description}</p>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin: 20px 0;">
                    <div><i class="fas fa-gas-pump"></i> <strong>Fuel Type:</strong> ${car.fuel}</div>
                    <div><i class="fas fa-cogs"></i> <strong>Transmission:</strong> ${car.transmission}</div>
                    <div><i class="fas fa-road"></i> <strong>Mileage:</strong> ${car.mileage.toLocaleString()} mi</div>
                    <div><i class="fas fa-calendar-alt"></i> <strong>Year:</strong> ${car.year}</div>
                </div>
                <button class="btn" style="width: 100%;">Schedule a Test Drive</button>
            </div>
        `;
        modal.style.display = 'block';
    }
}

// Filter cars based on criteria
function filterCars() {
    const makeValue = makeFilter.value.toLowerCase();
    const priceValue = priceFilter.value;
    const searchValue = searchFilter.value.toLowerCase();
    
    const filteredCars = cars.filter(car => {
        return (
            (makeValue === '' || car.make.toLowerCase() === makeValue) &&
            (priceValue === '' || car.price <= parseInt(priceValue)) &&
            (searchValue === '' || 
             car.make.toLowerCase().includes(searchValue) || 
             car.model.toLowerCase().includes(searchValue))
        );
    });
    
    displayCars(filteredCars);
}

// Setup event listeners
function setupEventListeners() {
    // Mobile menu toggle
    mobileMenu.addEventListener('click', function() {
        navLinks.classList.toggle('active');
    });
    
    // Close modal
    closeModal.addEventListener('click', function() {
        modal.style.display = 'none';
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
    
    // Filter event listeners
    makeFilter.addEventListener('change', filterCars);
    priceFilter.addEventListener('change', filterCars);
    searchFilter.addEventListener('input', filterCars);
    
    // Newsletter form submission
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('newsletter-email').value;
        alert(`Thank you for subscribing with ${email}! You'll receive our latest updates soon.`);
        this.reset();
    });
}