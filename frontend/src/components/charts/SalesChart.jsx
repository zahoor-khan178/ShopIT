import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

// Register Chart.js components
ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);



// Renamed to SalesChart and exported as default to match your Dashboard import
const SalesChart = ({ graphData }) => {

    const options = {
        responsive: true,
        interaction: {
            mode: 'index',
            intersect: false,
        },
        stacked: false,
        plugins: {
            title: {
                display: true,
                text: 'Monthly Sales & Orders Analytics',
            },
        },
        scales: {
            y: {
                type: 'linear',
                display: true,
                position: 'left',
                title: {
                    display: true,
                    text: 'Sales ($)'
                }
            },
            y1: {
                type: 'linear',
                display: true,
                position: 'right',
                grid: {
                    drawOnChartArea: false, // Prevents overlapping grid lines
                },
                title: {
                    display: true,
                    text: 'Orders Count'
                }
            },
        },
    };

    const labels = graphData.map((item) => item.date);

    const data = {
        labels,
        datasets: [
            {
                label: 'Sales ($)',
                data:graphData.map(item => item.sales),
                borderColor: '#198753',
                backgroundColor: 'rgba(42, 117, 83, 0.5)',
                yAxisID: 'y',
            },
            {
                label: 'Orders',
                data: graphData.map(item => item.numOrders),
                borderColor: 'rgb(220, 52, 69)',
                backgroundColor: 'rgba(201, 68, 82, 0.5)',
                yAxisID: 'y1',
            },
        ],
    };
    return (
        <div className="card p-4 my-4 shadow-sm">
            <Line options={options} data={data} />
        </div>
    );
};

export default SalesChart;