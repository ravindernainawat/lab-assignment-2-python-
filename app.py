from flask import Flask, render_template, request, redirect, url_for, flash
import statistics
import random

app = Flask(__name__)
app.secret_key = 'your_secret_key_here'  # For flash messages

# Global variable to store marks data
marks_data = {}

def calculate_average(marks_dict):
    if not marks_dict:
        return 0
    return sum(marks_dict.values()) / len(marks_dict)

def calculate_median(marks_dict):
    if not marks_dict:
        return 0
    marks_list = list(marks_dict.values())
    return statistics.median(marks_list)

def find_max_score(marks_dict):
    if not marks_dict:
        return 0
    return max(marks_dict.values())

def find_min_score(marks_dict):
    if not marks_dict:
        return 0
    return min(marks_dict.values())

def assign_grade(marks):
    if marks >= 90:
        return "A"
    elif marks >= 80:
        return "B"
    elif marks >= 70:
        return "C"
    elif marks >= 60:
        return "D"
    else:
        return "F"

def calculate_grades(marks_dict):
    grades = {name: assign_grade(mark) for name, mark in marks_dict.items()}
    return grades

def filter_pass_fail_students(marks_dict):
    passed_students = [name for name, m in marks_dict.items() if m >= 40]
    failed_students = [name for name, m in marks_dict.items() if m < 40]
    return passed_students, failed_students

def ai_insight(marks_dict):
    if not marks_dict:
        return "No data available for insights."
    avg = calculate_average(marks_dict)
    if avg >= 80:
        return "Excellent class performance! Students are excelling."
    elif avg >= 60:
        return "Good performance. Consider additional support for struggling students."
    else:
        return "Class needs improvement. Review teaching methods and provide extra help."

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/input', methods=['GET', 'POST'])
def input_data():
    global marks_data
    if request.method == 'POST':
        marks_data = {}
        num_students = int(request.form['num_students'])
        for i in range(num_students):
            name = request.form[f'name_{i}']
            mark = float(request.form[f'mark_{i}'])
            if mark < 0 or mark > 100:
                flash('Marks must be between 0 and 100!')
                return redirect(url_for('input_data'))
            marks_data[name] = mark
        return redirect(url_for('results'))
    return render_template('input.html')

@app.route('/results')
def results():
    if not marks_data:
        flash('No data available. Please input student data first.')
        return redirect(url_for('input_data'))
    
    grades = calculate_grades(marks_data)
    stats = {
        'average': calculate_average(marks_data),
        'median': calculate_median(marks_data),
        'max_score': find_max_score(marks_data),
        'min_score': find_min_score(marks_data)
    }
    grade_dist = {}
    for grade in ["A", "B", "C", "D", "F"]:
        grade_dist[grade] = list(grades.values()).count(grade)
    
    passed, failed = filter_pass_fail_students(marks_data)
    ai_insight_text = ai_insight(marks_data)
    
    return render_template('results.html', marks=marks_data, grades=grades, stats=stats, grade_dist=grade_dist, passed=passed, failed=failed, ai_insight=ai_insight_text)

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)