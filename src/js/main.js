/**
 * !(i)
 * Код попадает в итоговый файл, только когда вызвана функция, например FLSFunctions.spollers();
 * Или когда импортирован весь файл, например import "files/script.js";
 * Неиспользуемый код в итоговый файл не попадает.

 * Если мы хотим добавить модуль следует его раскомментировать
 */
// import { MousePRLX } from './libs/parallaxMouse'
// import AOS from 'aos'
// Импорт основного класса Swiper
import Swiper from "swiper";

// Импорт ТОЛЬКО необходимых модулей
import { EffectCoverflow, FreeMode, Navigation, Thumbs } from "swiper/modules";

// Импорт ТОЛЬКО необходимых стилей Swiper
import "swiper/css"; // Базовые стили Swiper
import "swiper/css/navigation"; // Стили для навигационных кнопок
import "swiper/css/thumbs"; // Стили для модуля Thumbs (если есть)
import "swiper/css/effect-coverflow"; // Стили для эффекта Coverflow
import { BaseHelpers } from "./helpers/base-helpers";
// import { PopupManager } from './modules/popup-manager';
import { BurgerMenu } from "./modules/burger-menu";
// import { Tabs } from './modules/tabs';
import { Accordion } from "./modules/accordion";
// Если ты не используешь Pagination, не импортируй:
// import 'swiper/css/pagination';

// Инициализация Swiper: привязка модулей к Swiper
Swiper.use([
	Navigation,
	Thumbs,
	EffectCoverflow,
	FreeMode,
	// Pagination // Закомментируй, если не используешь
]);

BaseHelpers.checkWebpSupport();

BaseHelpers.calcScrollbarWidth();

BaseHelpers.addTouchClass();

// BaseHelpers.addLoadedClass();

BaseHelpers.headerFixed();

/**
 * Открытие/закрытие модальных окон
 * Чтобы модальное окно открывалось и закрывалось
 * На окно повешай атрибут data-popup="<название окна>"
 * На кнопку, которая вызывает окно повешай атрибут data-type="<название окна>"

 * На обертку(.popup) окна добавь атрибут '[data-close-overlay]'
 * На кнопку для закрытия окна добавь класс '.button-close'
 * */
// new PopupManager();

/**
 *  Модуль для работы с меню (Бургер)
 * */
new BurgerMenu().init();

/**
 *  Библиотека для анимаций
 *  документация: https://michalsnik.github.io/aos
 * */
// AOS.init();

/**
 * Параллакс мышей
 * */
// new MousePRLX();

// new Tabs('tabs-example', {
// 	onChange: (data) => {
// 		console.log(data);
// 	},
// });

document.addEventListener("DOMContentLoaded", initializeCountersOnView);

function animateCounter(element, duration = 1000) {
	const targetValue = +element.getAttribute("data-target");
	const startTime = performance.now();

	function update(now) {
		const elapsed = now - startTime;
		const progress = Math.min(elapsed / duration, 1);
		const value = Math.floor(progress * targetValue);
		element.innerText = value.toLocaleString() + "+";

		if (progress < 1) {
			requestAnimationFrame(update);
		}
	}

	requestAnimationFrame(update);
}

function initializeCountersOnView() {
	const counters = document.querySelectorAll('[id^="counter-"]');

	const observer = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					animateCounter(entry.target);
					observer.unobserve(entry.target);
				}
			});
		},
		{ threshold: 0.5 }
	); // Срабатывает, когда элемент наполовину виден

	counters.forEach((counter) => observer.observe(counter));
}

let totalSeconds = 3 * 24 * 3600 + 5 * 3600 + 44 * 60 + 12;

function updateTimer() {
	// Рассчитываем дни, часы, минуты и секунды
	let days = Math.floor(totalSeconds / (24 * 3600));
	let hours = Math.floor((totalSeconds % (24 * 3600)) / 3600);
	let minutes = Math.floor((totalSeconds % 3600) / 60);
	let seconds = totalSeconds % 60;

	// Форматируем время с ведущими нулями, если нужно
	hours = hours.toString().padStart(2, "0");
	minutes = minutes.toString().padStart(2, "0");
	seconds = seconds.toString().padStart(2, "0");

	// Обновляем текст внутри элемента <span>
	document.getElementById("timer").innerText = `${days} дня ${hours}:${minutes}:${seconds}`;

	// Уменьшаем общее количество секунд
	if (totalSeconds > 0) {
		totalSeconds--;
	} else {
		clearInterval(timerInterval); // Останавливаем таймер, когда время истечет
	}
}

// Запускаем таймер с интервалом 1 секунда
let timerInterval = setInterval(updateTimer, 1000);

// Первоначальное обновление таймера
updateTimer();

// Флаг состояния свайпа


// Флаг состояния свайпа
let isSwiping = false;

const programsSlider = new Swiper(".programs-slider", {
	slidesPerView: "1.2",
	centeredSlides: true,
	spaceBetween: 12,
	loop: true,
	grabCursor: true,
	loopAddBlankSlides: true,
	slideToClickedSlide: false, // Отключаем, чтобы не конфликтовало
	navigation: {
		nextEl: ".programs-next",
		prevEl: ".programs-prev",
	},
	breakpoints: {
		320: { slidesPerView: 1.2 },
		768: { slidesPerView: 2.1 },
		992: { slidesPerView: 3.4 },
		1900: { slidesPerView: 5.4 },
	},
	on: {
		slideChangeTransitionStart() {
			isSwiping = true;
		},
		slideChangeTransitionEnd() {
			setTimeout(() => {
				isSwiping = false;
			}, 50);
		},
		// Дополнительно отслеживаем touchStart/touchEnd
		touchStart() {
			isSwiping = false;
		},
		touchEnd() {
			// Короткая задержка после завершения touch
			setTimeout(() => {
				isSwiping = false;
			}, 50);
		}
	}
});

// Блокируем клики по ссылкам во время свайпа
document.querySelectorAll('.programs-slider .swiper-slide a').forEach(link => {
	link.addEventListener('click', (e) => {
		if (isSwiping) {
			e.preventDefault();
			e.stopPropagation();
			return false;
		}
	});
});

document.querySelectorAll(".prof-slider .item").forEach((item) => {
	const textBox = item.querySelector(".text-box");
	const pElement = textBox.querySelector("p:last-child");
	item.addEventListener("mouseenter", () => {
		const pHeight = pElement.scrollHeight; // Получаем высоту p

		// Поднимаем text-box на высоту p
		textBox.style.transform = `translateY(-${32}px)`;

		// Увеличиваем высоту p и делаем его видимым
		pElement.style.height = `${pHeight}px`;
		pElement.style.opacity = "1";
	});
	item.addEventListener("mouseleave", () => {
		// Возвращаем text-box на исходное положение
		textBox.style.transform = "translateY(0)";

		// Скрываем p
		pElement.style.height = "0"; // Возвращаем высоту на 0
		pElement.style.opacity = "0";
	});
});

var profNavSlider = new Swiper(".prof-nav-slider", {
	spaceBetween: 10,
	slidesPerView: 3,
	freeMode: true,
	watchSlidesProgress: true,
});
var profSlider = new Swiper(".prof-slider", {
	spaceBetween: 10,
	allowTouchMove: false,
	thumbs: {
		swiper: profNavSlider,
	},
	breakpoints: {
		993: {
			allowTouchMove: true,
		},
	},
});
var reviewsSlider = new Swiper(".reviews-slider", {
	effect: "coverflow",
	grabCursor: true,
	centeredSlides: true,
	slidesPerView: 5,
	initialSlide: 3,
	loop: true,
	autoHeight: true,
	coverflowEffect: {
		rotate: 0,
		stretch: 30,
		depth: 100,
		modifier: 1.5,
		slideShadows: false,
	},
	breakpoints: {
		320: {
			slidesPerView: 1.2,
		},
		540: {
			slidesPerView: 2.1,
		},
		768:{
			slidesPerView: 3,
		},
		1024:{
			slidesPerView: 3.5,
		},
		1400:{
			slidesPerView: 5,
		},
	},
	navigation: {
		nextEl: ".reviews-next",
		prevEl: ".reviews-prev",
	},
});
var resultNavSlider = new Swiper(".result-nav-slider", {
	spaceBetween: 24,
	slidesPerView: 4,
	freeMode: true,
	watchSlidesProgress: true,
});
var resultSlider = new Swiper(".result-slider", {
	spaceBetween: 20,
	autoHeight: true,
	thumbs: {
		swiper: resultNavSlider,
	},
});

var modalSlider = new Swiper(".modal-slider", {
	slidesPerView: "1",
	centeredSlides: false,
	spaceBetween: 0,
	loop: true,
	grabCursor: true,
	loopAddBlankSlides: true,
	slideToClickedSlide: true,
	navigation: {
		nextEl: ".modal-next",
		prevEl: ".modal-prev",
	},
});

let mobSlider = new Swiper(".mob-slider", {
	slidesPerView: "1",
	centeredSlides: false,
	spaceBetween: 0,
	loop: true,
	grabCursor: true,
	loopAddBlankSlides: true,
	slideToClickedSlide: true,
	allowTouchMove: false,
	navigation: {
		nextEl: ".mob-next",
		prevEl: ".mob-prev",
	},
});

//Аккардион

const accordionResult = new Accordion(".accordion-result", {
	shouldOpenAll: false,
	defaultOpen: [],
	collapsedClass: "open",
	multiple: false,
});
new Accordion(".footer-accordion", {
	shouldOpenAll: false,
	defaultOpen: [],
	collapsedClass: "open",
	multiple: false,
});

document.addEventListener("DOMContentLoaded", function () {
	const dropdown = document.querySelector(".mob-menu .dropdown");
	const menu = document.querySelector(".mob-menu .dropdown-menu");

	dropdown.addEventListener("click", function (e) {
		e.stopPropagation(); // Чтобы клик внутри не закрывал меню
		menu.classList.toggle("active");
	});

	document.addEventListener("click", function () {
		menu.classList.remove("active"); // Закрытие при клике вне меню
	});

	menu.addEventListener("click", function (e) {
		e.stopPropagation(); // Чтобы клик внутри меню не закрыл его
	});

	//** Маска */

	const phoneInputs = document.querySelectorAll('input[name="formParams[phone]"]');

	if (phoneInputs.length > 0) {
		const im = new Inputmask("+7 (999) 999-99-99");

		phoneInputs.forEach((input) => {
			im.mask(input);
		});
	}

	//pop-up Cookie

	const cookieConsentModal = new bootstrap.Modal(document.getElementById("cookieConsentModal"));
	const acceptCookiesBtn = document.getElementById("acceptCookies");
	// declineCookiesBtn больше не нужен, так как нет кнопки "Отклонить"
	const cookieName = "cookie_consent_accepted"; // Имя куки для сохранения согласия

	// Функция для установки куки
	function setCookie(name, value, days) {
		let expires = "";
		if (days) {
			const date = new Date();
			date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
			expires = "; expires=" + date.toUTCString();
		}
		document.cookie = name + "=" + (value || "") + expires + "; path=/";
	}

	// Функция для получения куки
	function getCookie(name) {
		const nameEQ = name + "=";
		const ca = document.cookie.split(";");
		for (let i = 0; i < ca.length; i++) {
			let c = ca[i];
			while (c.charAt(0) === " ") c = c.substring(1, c.length);
			if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
		}
		return null;
	}

	// Проверяем, давал ли пользователь уже согласие
	if (!getCookie(cookieName)) {
		cookieConsentModal.show(); // Показываем модальное окно, если согласия нет
	}

	// Обработчик для кнопки "Принять"
	acceptCookiesBtn.addEventListener("click", function () {
		setCookie(cookieName, "true", 365); // Устанавливаем куки на 365 дней
		cookieConsentModal.hide(); // Скрываем модальное окно
		console.log("Куки приняты");
		// Здесь можно добавить код для активации трекеров или других скриптов
	});
});

