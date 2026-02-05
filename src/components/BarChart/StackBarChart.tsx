import React, { useState } from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { useAudioContext } from '../../context/AudioContext';
import Loader from '../Loader/Loader';
import Alert from '../Alert/Alert';


const StackBarChart: React.FC = () => {
    const { callData, agentScore, selectedAudioFiles } = useAudioContext();
    // State variables
    const [viewSubdivision, setViewSubdivision] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState('');

    // Data for main chart
    const data = [
        parseFloat(agentScore.communication_percentage.toFixed(2)),
        parseFloat(agentScore.rapport_building_percentage.toFixed(2)),
        parseFloat(agentScore.greeting_percentage.toFixed(2)),
        parseFloat(agentScore.resolution_approach_percentage.toFixed(2))
    ];

    const categories = ['Communication', 'Rapport Building', 'Greeting', 'Resolution'];

    // Data for subdivisions
    const subdivisionData = callData.agent_score_param



    // Function to handle bar click event
    const handleBarClick = (category: string) => {
        setSelectedCategory(category);
        setViewSubdivision(true);
    };

    // Function to handle back button click
    const handleBackButtonClick = () => {
        setViewSubdivision(false);
        setSelectedCategory('');
    };

    const options: Highcharts.Options = {
        chart: {
            type: 'bar'
        },
        credits: {
            enabled: false,
        },
        legend: {
            enabled: false
        },
        title: {
            text: ''
        },
        xAxis: {
            categories: categories,
            title: {
                text: null
            }
        },
        yAxis: {
            enabled: false,
            title: {
                text: null
            }
        },
        plotOptions: {
            series: {
                stacking: 'normal',
                dataLabels: {
                    enabled: true
                }
            },
            bar: {
                borderRadius: '50%',
                dataLabels: {
                    enabled: true,
                    formatter: function () {
                        return this.y?.toFixed(2) + '%';
                    }
                },
                groupPadding: 0.1,
                events: {
                    click: function (e) {
                        const idx = e.point.index ?? 0
                        handleBarClick(categories[idx]);
                    }
                }
            }
        },
        series: [{
            type: 'bar',
            name: '',
            data: data.map(item => ({
                y: item,
                color: '#3b82f6'
            }))
        }]
    };

    // Render subdivision chart or main chart based on viewSubdivision state
    return (
        <div className="w-1/2 max-w-1/2 min-h-64 max-h-64 bg-white bordertext-gray-900 border border-gray-200 rounded-lg overflow-hidden">
            <div className="font-semibold text-gray-900 border-b p-2 flex justify-between">
                <h2>{selectedAudioFiles.count == 1 ? "Agent Quality Score Factors" : "Avg Agent Quality Score Factors"}</h2>
                {viewSubdivision && <button onClick={handleBackButtonClick} className='bg-blue-500 hover:bg-blue-700 text-white  text-xs font-light p-1 rounded'>Back</button>}
            </div>
            <div className={`flex flex-col h-[84%] justify-center ${callData.isLoading || callData.isFalied ? "items-center" : ""}`}>
                {callData.isLoading ? <Loader /> : callData.isFalied ? <Alert />
                 : (
                        viewSubdivision ? (
                            <>
                                <HighchartsReact
                                    highcharts={Highcharts}
                                    options={{
                                        ...options,
                                        plotOptions: {
                                            series: {
                                                stacking: 'normal',
                                                dataLabels: {
                                                    enabled: true
                                                }
                                            },
                                            bar: {
                                                borderRadius: '50%',
                                                dataLabels: {
                                                    enabled: true,
                                                    //@ts-ignore
                                                    formatter: function () {
                                                         //@ts-ignore
                                                        return this.y + ' / 5';
                                                    }
                                                },
                                                groupPadding: 0.1,
                                             
                            
                                            }
                                        },
                                        xAxis: {
                                            //@ts-ignore
                                            categories: subdivisionData[selectedCategory]?.map(item => item.name),
                                            title: {
                                                text: null
                                            }
                                        },
                                        series: [{
                                            type: 'bar',
                                            name: selectedCategory,
                                             //@ts-ignore
                                            data: subdivisionData[selectedCategory]?.map(item => ({
                                                y: item.value,
                                                color: item.color
                                            }))
                                        }]
                                    }} />
                            </>
                        ) : (
                                <HighchartsReact
                                    highcharts={Highcharts}
                                    options={options} />
                            )
                )}
            </div>
        </div>
    );
};

export default StackBarChart;
