<!-- app.yaml -->
runtime: python39
entrypoint: python main.py
<!-- Create an application that prints your Name, seat number, department 5 times on separate lines using python/java. Make use of for loop and -->
<!-- main.py -->
from flask import Flask

app = Flask(__name__)

@app.route('/')
def home():

    output = ""

    for i in range(5):
        output += "Name : Shrawani<br>"
        output += "Seat No : 12345<br>"
        output += "Department : Computer Engineering<br><br>"

    return output

if __name__ == '__main__':
    app.run(host='127.0.0.1', port=8080, debug=True)


<!-- Create an application to perform addition, multiplication, division and subtraction of two numbers. -->
<!-- main.py -->
from flask import Flask

app = Flask(__name__)

@app.route('/')
def calculator():

    a = 20
    b = 10

    add = a + b
    sub = a - b
    mul = a * b
    div = a / b

    output = f"""
    Number 1 = {a}<br>
    Number 2 = {b}<br><br>

    Addition = {add}<br>
    Subtraction = {sub}<br>
    Multiplication = {mul}<br>
    Division = {div}<br>
    """

    return output

if __name__ == '__main__':
    app.run(host='127.0.0.1', port=8080, debug=True)

<!-- Create an application to display the table of 10 using python/java. Make use of appropriate loop. Display the table in following format 10 x 1 = 10 10 x 2 = 20 -->
<!-- main.py -->
from flask import Flask

app = Flask(__name__)

@app.route('/')
def table():

    output = ""

    for i in range(1, 11):
        output += f"10 x {i} = {10*i}<br>"

    return output

if __name__ == '__main__':
    app.run(host='127.0.0.1', port=8080, debug=True)


<!-- Create an application to display the first 10 elements of the Fibonacci series using python/java. -->
from flask import Flask

app = Flask(__name__)

@app.route('/')
def fibonacci():

    n1 = 0
    n2 = 1

    output = "First 10 Fibonacci Numbers:<br><br>"

    for i in range(10):
        output += str(n1) + "<br>"

        temp = n1 + n2
        n1 = n2
        n2 = temp

    return output

if __name__ == '__main__':
    app.run(host='127.0.0.1', port=8080, debug=True)


<!-- Write an application Python program to find the largest number among the three input numbers -->
from flask import Flask

app = Flask(__name__)

@app.route('/')
def largest():

    num1 = 25
    num2 = 40
    num3 = 18

    if num1 >= num2 and num1 >= num3:
        largest_num = num1

    elif num2 >= num1 and num2 >= num3:
        largest_num = num2

    else:
        largest_num = num3

    output = f"""
    Number 1 = {num1}<br>
    Number 2 = {num2}<br>
    Number 3 = {num3}<br><br>

    Largest Number = {largest_num}
    """

    return output

if __name__ == '__main__':
    app.run(host='127.0.0.1', port=8080, debug=True)



Edit->preferences->Python path dena h(this PC/Cdrive/Python 27/pythonw.exe)
                 ->App Engine Path(This PC/Cdrive/Program Files/Google/Google App Engone)
Create a folder on desktop call 'app'
Go to google app engine->File->Create new application
Appliction Name:engine app
parent directory:desktop/app
