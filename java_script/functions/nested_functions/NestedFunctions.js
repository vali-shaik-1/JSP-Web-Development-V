// nested functions

function grandFatherFunction(){
    console.log("GrandFatherFunction...");
    function fatherFunction(){
        console.log("FatherFunction...");
        function childFunction(){
            console.log("ChildFunction..");
        }
        childFunction();
    }
    fatherFunction();
}
grandFatherFunction();

// recommended approach to perform nested functions
function grandFatherFunction(){
    console.log("GrandFatherFunction...");
    function fatherFunction(){
        console.log("FatherFunction...");
        function childFunction(){
            console.log("ChildFunction");
        }
        return childFunction;
    }
    return fatherFunction;
}
let returnedFatherFunction=grandFatherFunction();
let returnedChildFunction = returnedFatherFunction();
returnedChildFunction();