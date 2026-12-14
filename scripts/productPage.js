function sliderCreate(product) {
	var carouselInner = document.getElementById('car-inner');

	for (var i = 0; i < product.images.length; i++) {
		var carouselItem = document.createElement('div');
		carouselItem.className = "carousel-item";
		var carouselItemImg = document.createElement('img');
		carouselItemImg.className = "img-responsive";
		carouselItemImg.setAttribute('src', product.images[i]);
		if (i == 0) {
			carouselItem.className = "carousel-item active";
		}
		carouselItem.appendChild(carouselItemImg);
		carouselInner.appendChild(carouselItem);
	}
}

function productInit(product) {
	var productBanner = document.getElementById('prod-ban');
	var productBannerImg = document.createElement('img');
	productBannerImg.setAttribute('src', product.slide);
	productBanner.appendChild(productBannerImg);
	var productName = document.getElementById('product-name');
	productName.innerHTML = product.brand + ' ' + product.name;
	var productPrice = document.getElementById('product-price');
	productPrice.innerHTML = "Цена: " + product.price;

	var params = [
		{ field: 'width',     unit: 'мм' },
		{ field: 'height',    unit: 'мм' },
		{ field: 'depth',     unit: 'мм' },
		{ field: 'weight',    unit: 'гм' },
		{ field: 'material',  unit: '' },
		{ field: 'colour',    unit: '' },
		{ field: 'gender',    unit: '' },
		{ field: 'mechanism', unit: '' },
		{ field: 'country',   unit: '' }
	];

	for (var p of params) {
		if (product[p.field] != null) {
			var els = document.getElementsByClassName('param-' + p.field);
			for (var i = 0; i < els.length; i++) {
				els[i].innerHTML = product[p.field] + p.unit;
			}
		}
	}

	sliderCreate(product);
	commentsListCreate(catalog.find(product => parseInt(product.id) == parseInt(params["id"])));
}

productInit(productById);