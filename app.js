const textPozpatku = (text) => {
	return text.split('').reverse().join('');
};

const list = document.querySelectorAll('li');

list.forEach((item) => {
  const newText = item.textContent.toLowerCase().replaceAll(' ', ''); //program ignoruje velikost písmen a mezery uvnitř řetězce

  if (newText === textPozpatku(newText)) {
    item.classList.add('palindrom');
  }

});


