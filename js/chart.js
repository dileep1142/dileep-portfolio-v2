const chartCanvas =
document.getElementById("taskChart");

let taskChart;

function updateChart(){

  if(!chartCanvas || typeof Chart === "undefined"){
    return;
  }

  const tasks = getTasks();

  const completed =
  tasks.filter(task => task.completed).length;

  const pending =
  tasks.length - completed;

  if(taskChart){
    taskChart.destroy();
  }

  taskChart = new Chart(chartCanvas, {

    type: "doughnut",

    data: {

      labels: [
        "Completed",
        "Pending"
      ],

      datasets: [

        {
          data: [
            completed,
            pending
          ],

          backgroundColor: [
            "#22c55e",
            "#f59e0b"
          ],

          borderWidth: 0
        }

      ]

    },

    options: {

      responsive: true,

      maintainAspectRatio: false,

      plugins: {

        legend: {

          position: "bottom",

          labels: {
            color: "#ffffff"
          }

        }

      }

    }

  });

}

updateChart();