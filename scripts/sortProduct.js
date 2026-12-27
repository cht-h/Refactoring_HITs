include("./scripts/output.js");
include("./scripts/price.js");

function Merge(arr, index, by, lowToHigh)
{
	var newarr = [];
	var len = arr.length;
	var left = createCursor(0, index, len);
	var right = createCursor(index, index, len);
	var i = 0;

	while (i < len)
	{
		if (left.exhausted && right.exhausted)
		{
			left.exhausted = false;
			right.exhausted = false;
		}

		var dataLeft = left.exhausted || right.exhausted ? null : getSortValue(arr[left.position], by);
		var dataRight = left.exhausted || right.exhausted ? null : getSortValue(arr[right.position], by);

		if (shouldTakeLeft(left, right, dataLeft, dataRight, len, lowToHigh))
		{
			newarr[i++] = arr[left.position];
			advanceCursor(left, index, len);
		}
		else if (shouldTakeRight(left, right, dataLeft, dataRight, len, lowToHigh))
		{
			newarr[i++] = arr[right.position];
			advanceCursor(right, index, len);
		}
	}

	return newarr;
}

function createCursor(position, index, len)
{
	return { position: position, index: index, len: len, exhausted: false };
}

function advanceCursor(cursor, index, len)
{
	cursor.position++;
	if (cursor.position % index == 0)
	{
		cursor.exhausted = true;
		if (cursor.position != len - 1)
		{
			cursor.position = cursor.position + index;
		}
	}
}

function getSortValue(item, by)
{
	if (by == 0)
	{
		return new Price(item.price).amount;
	}
	if (by == 1)
	{
		return item.name;
	}

	var value = 0;
	for (var review of item.reviews)
	{
		value += review.assessment / item.comments.length;
	}
	return value;
}

function shouldTakeLeft(left, right, dataLeft, dataRight, len, lowToHigh)
{
	if (left.exhausted)
	{
		return false;
	}
	if (right.position >= len || dataRight == null || right.exhausted)
	{
		return true;
	}
	return isLeftPreferred(dataLeft, dataRight, lowToHigh);
}

function shouldTakeRight(left, right, dataLeft, dataRight, len, lowToHigh)
{
	if (right.exhausted)
	{
		return false;
	}
	if (left.position >= len || dataLeft == null || left.exhausted)
	{
		return true;
	}
	return isLeftPreferred(dataRight, dataLeft, lowToHigh);
}

function isLeftPreferred(dataLeft, dataRight, lowToHigh)
{
	if (lowToHigh)
	{
		return dataLeft <= dataRight;
	}
	return dataLeft >= dataRight;
}

function MergeSort(array, by, lowToHigh = true) 
{
	var i = 1;
	var len = array.length;

    if(by == "price")
        by = 0;
    else if(by == "name")
        by = 1;
    else if(by == "rating")
        by = 2;
	while (i < len) 
	{	
		array = Merge(array, i, by, lowToHigh);
		i *= 2;
	}

    cardList(array);

	return array;
}