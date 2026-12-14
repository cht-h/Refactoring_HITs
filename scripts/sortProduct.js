include("./scripts/output.js");


function Merge(arr, index, by, lowToHigh)
{
	var newarr = [];
	var len = arr.length;
    var i = 0, j = 0;
	var left = 0, right = index; 
	var leftStopped = false;	
	var rightStopped = false;	
	
	var dataLeft;
	var dataRight;


    if(lowToHigh == true)
    {
        while (i < len)
        {
            if(right < len && left < len)
            {
                if(by == 0)
                {
                    dataLeft = +arr[left].price;
                    dataRight = +arr[right].price;
                }
                else if(by == 1)
                {
                    dataLeft = arr[left].name;
                    dataRight = arr[right].name;
                }
                else
                {
                    dataLeft = 0;
                    dataRight = 0;
                    for (var review of arr[left].reviews)
                    {
                        dataLeft += review.assessment/arr[left].comments.length;
                    }
                    for (var review of arr[right].reviews)
                    {
                        dataRight += review.assessment/arr[right].comments.length;
                    }
                }
    
                
            }
                    
            if ((right >= len || dataRight == null || dataLeft <= dataRight || rightStopped) && !leftStopped)
            {
                newarr[i] = arr[left++];
                
    
                if (left % index == 0)
                {
                    leftStopped = true;
                    if (left != len - 1)
                        left = left + index;
                }
                i++;
            }
            else if ((left >= len || dataLeft == null || dataLeft >= dataRight || leftStopped) && !rightStopped)
            {
                newarr[i] = arr[right++];
                if (right % index == 0)
                {
                    rightStopped = true;
                    if (right != len - 1)
                        right = right + index;
                }
                i++;
            }
            else if (rightStopped && leftStopped)
            {
                rightStopped = false;
                leftStopped = false;
            }
    
        }
    
    }
    else if(lowToHigh == false)
    {
        while (i < len)
        {
            if(right < len && left < len)
            {
                if(by == 0)
                {
                    dataLeft = +arr[left].price;
                    dataRight = +arr[right].price;
                }
                else if(by == 1)
                {
                    dataLeft = arr[left].name;
                    dataRight = arr[right].name;
                }
                else
                {
                    dataLeft = 0;
                    dataRight = 0;
                    for (var review of arr[left].reviews)
                    {
                        dataLeft += review.assessment/arr[left].comments.length;
                    }
                    for (var review of arr[right].reviews)
                    {
                        dataRight += review.assessment/arr[right].comments.length;
                    }
                }
            }
                    
            if ((right >= len || dataRight == null || dataLeft >= dataRight || rightStopped) && !leftStopped)
            {
                newarr[i] = arr[left++];
                
    
                if (left % index == 0)
                {
                    leftStopped = true;
                    if (left != len - 1)
                        left = left + index;
                }
                i++;
            }
            else if ((left >= len || dataLeft == null || dataLeft <= dataRight || leftStopped) && !rightStopped)
            {
                newarr[i] = arr[right++];
                if (right % index == 0)
                {
                    rightStopped = true;
                    if (right != len - 1)
                        right = right + index;
                }
                i++;
            }
            else if (rightStopped && leftStopped)
            {
                rightStopped = false;
                leftStopped = false;
            }
    
        }
    }
 	return newarr;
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