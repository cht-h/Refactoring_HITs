function getReplyAuthorName(product, commentId) {
    var replyTo = product.comments[commentId].reply_to;
    return product.comments[replyTo].authors_name;
}

function commentCreate(id, product) {
	let commentDiv = document.createElement('div');
	commentDiv.setAttribute('id', id);
	var commentMainDiv = product.comments[id].reply_to ? document.getElementById(product.comments[id].reply_to) : document.getElementById('main-comments-div');

	var comment = product.comments[id];
	commentDiv.appendChild(createCommentWrapper(comment));

	if (comment.reply_to != null) {
		appendReply(commentDiv, commentMainDiv, comment, product, id);
	}
	else {
		commentMainDiv.appendChild(commentDiv);
	}
}

function createCommentWrapper(comment) {
	let commentWrapper = document.createElement('div');
	commentWrapper.className = "comment";

	let authorImg = document.createElement('img');
	authorImg.className = "img-responsive";
	authorImg.setAttribute('src', "http://placehold.it/80x80/");

	let authorName = document.createElement('div');
	authorName.className = "author-name";
	authorName.innerHTML = comment.authors_name;

	let commentDate = document.createElement('div');
	commentDate.className = "comment-date";
	commentDate.innerHTML = comment.date;

	let commentContent = document.createElement('div');
	commentContent.className = "comment-content";
	let commentP = document.createElement('p');
	commentP.textContent = comment.comment;
	commentContent.appendChild(commentP);

	let commentButton = document.createElement('button');
	commentButton.innerHTML = "Ответить";
	commentButton.setAttribute('id', 'c-' + comment.id);
	commentButton.setAttribute('onclick', 'replyToComment(this)');

	commentWrapper.appendChild(authorImg);
	commentWrapper.appendChild(authorName);
	commentWrapper.appendChild(commentDate);
	commentWrapper.appendChild(commentContent);
	commentWrapper.appendChild(commentButton);

	return commentWrapper;
}

function appendReply(commentDiv, commentMainDiv, comment, product, id) {
	var commentP = commentDiv.querySelector('.comment-content p');
	commentP.textContent = getReplyAuthorName(product, id) + ', ' + commentP.textContent;

	var replyComment = document.createElement('div');
	replyComment.className = "inner-comments";

	var targetDiv = document.getElementById(comment.reply_to);
	replyComment.appendChild(commentDiv);
	targetDiv.appendChild(replyComment);
}

function removeCommentsList() {
	var commentsListDiv = document.getElementById('main-comments-div');
	while (commentsListDiv.firstChild) {
		commentsListDiv.removeChild(commentsListDiv.firstChild);
	}
}

function commentsListCreate(product) {
	removeCommentsList();
	for (var i = 0; i < product.comments.length; i++) {
		commentCreate(i, product);
	}
}

function addComment(form) {
	let name = form.elements.name.value;
	let tel = form.elements.tel.value;
	let text = form.elements.text.value;
	var replyCom = form.elements.replyTo.value == "" ? null : form.elements.replyTo.value;
	var month = new Date().getMonth() + 1;
	let date = new Date().getDate() + '.' + month + '.' + new Date().getFullYear();

	var newComment = {
		'authors_name': name,
      	'comment': text,
      	'date': date,
      	'phone': tel,
      	'reply_to': replyCom
	}
	
	catalog.find(product => parseInt(product.id) == parseInt(params["id"])).comments.push(newComment);
	form.elements.replyTo.value = null;
	commentsListCreate(catalog.find(product => parseInt(product.id) == parseInt(params["id"])));
	localStorage.setItem('catalog', JSON.stringify(catalog));
}

var activeReply = null;

function replyToComment(replyButton) {
	var replyId = replyButton.id.split('-');
	let form = document.forms.comment_form;

	if (activeReply == null) {
		activeReply = replyId[1];
		replyButton.innerHTML = "Отменить";
		form.elements.replyTo.value = replyId[1];
	}
	else if (activeReply == replyId[1]) {
		replyButton.innerHTML = "Ответить";
		form.elements.replyTo.value = null;
		activeReply = null;
	}
	else {
		var obj = document.getElementById('c-' + activeReply);
		obj.innerHTML = "Ответить";
		replyButton.innerHTML = "Отменить";
		activeReply = replyId[1];
		form.elements.replyTo.value = replyId[1];
	}
}