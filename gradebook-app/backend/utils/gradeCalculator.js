// Grade calculation utilities
function assignGrade(marks) {
  if (marks >= 90) return 'A';
  if (marks >= 80) return 'B';
  if (marks >= 70) return 'C';
  if (marks >= 60) return 'D';
  return 'F';
}

function calculateStatistics(students) {
  if (!students || students.length === 0) {
    return {
      average: 0,
      median: 0,
      max: 0,
      min: 0,
      total: 0
    };
  }

  const marks = students.map(s => s.marks).sort((a, b) => a - b);
  const sum = marks.reduce((acc, val) => acc + val, 0);
  const average = sum / marks.length;
  
  let median;
  const mid = Math.floor(marks.length / 2);
  if (marks.length % 2 === 0) {
    median = (marks[mid - 1] + marks[mid]) / 2;
  } else {
    median = marks[mid];
  }

  return {
    average: parseFloat(average.toFixed(2)),
    median: parseFloat(median.toFixed(2)),
    max: Math.max(...marks),
    min: Math.min(...marks),
    total: students.length
  };
}

function getGradeDistribution(students) {
  const distribution = { A: 0, B: 0, C: 0, D: 0, F: 0 };
  students.forEach(student => {
    if (distribution.hasOwnProperty(student.grade)) {
      distribution[student.grade]++;
    }
  });
  return distribution;
}

function getPassFailSummary(students) {
  const passed = students.filter(s => s.marks >= 40);
  const failed = students.filter(s => s.marks < 40);
  
  return {
    passed: {
      count: passed.length,
      students: passed
    },
    failed: {
      count: failed.length,
      students: failed
    }
  };
}

module.exports = {
  assignGrade,
  calculateStatistics,
  getGradeDistribution,
  getPassFailSummary
};
