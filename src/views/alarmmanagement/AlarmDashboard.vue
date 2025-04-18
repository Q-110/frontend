<template>
  <el-row :gutter="20" class="alarm-dashboard">
    <!-- 左侧面板 -->
    <el-col :span="11">
      <el-card>
        <template #header>
          <h1>主坝测点布置图</h1>
        </template>
        <div class="map-placeholder">
          <svg width="100%" height="100%" viewBox="0 0 640 360" class="transparent-svg">
            <!-- 大坝面板轮廓 -->
            <polyline
              points="-16.25,37 -16.25,48.5 0.09,96.5 105.59,96.5 105.68,183 112.18,183 232.28,325.75 315.75,325.75 547.5,221.25 578.1,105 576.34,96.75 591.54,38.25 591.54,37 -16.25,37"
              :style="{ fill: 'none', stroke: strokeColor, 'stroke-width': 3 }" />

            <!-- 内部竖线-->
            <line x1="-7.75" y1="37" x2="-7.75" y2="70.25" :style="{ stroke: strokeColor, 'stroke-width': 1 }" />
            <line x1="3.75" y1="37" x2="3.75" y2="96.5" :style="{ stroke: strokeColor, 'stroke-width': 1 }" />
            <line x1="15.25" y1="37" x2="15.25" y2="96.5" :style="{ stroke: strokeColor, 'stroke-width': 1 }" />
            <line x1="38" y1="37" x2="38" y2="96.5" :style="{ stroke: strokeColor, 'stroke-width': 1 }" />
            <line x1="61" y1="37" x2="61" y2="96.5" :style="{ stroke: strokeColor, 'stroke-width': 1 }" />
            <line x1="83.75" y1="37" x2="83.75" y2="96.5" :style="{ stroke: strokeColor, 'stroke-width': 1 }" />
            <line x1="105.5" y1="37" x2="105.5" y2="96.5" :style="{ stroke: strokeColor, 'stroke-width': 1 }" />
            <line x1="115.25" y1="37" x2="115.25" y2="171.5" :style="{ stroke: strokeColor, 'stroke-width': 1 }" />
            <line x1="138" y1="37" x2="138" y2="191.75" :style="{ stroke: strokeColor, 'stroke-width': 1 }" />
            <line x1="149.5" y1="37" x2="149.5" y2="205.5" :style="{ stroke: strokeColor, 'stroke-width': 1 }" />
            <line x1="161" y1="37" x2="161" y2="219.25" :style="{ stroke: strokeColor, 'stroke-width': 1 }" />
            <line x1="175.25" y1="37" x2="172.25" y2="232.5" :style="{ stroke: strokeColor, 'stroke-width': 1 }" />
            <line x1="183.75" y1="37" x2="183.75" y2="246" :style="{ stroke: strokeColor, 'stroke-width': 1 }" />
            <line x1="195.25" y1="37" x2="195.25" y2="259.75" :style="{ stroke: strokeColor, 'stroke-width': 1 }" />
            <line x1="206.5" y1="37" x2="206.5" y2="273" :style="{ stroke: strokeColor, 'stroke-width': 1 }" />
            <line x1="218" y1="37" x2="218" y2="286.75" :style="{ stroke: strokeColor, 'stroke-width': 1 }" />
            <line x1="241" y1="37" x2="241" y2="311.5" :style="{ stroke: strokeColor, 'stroke-width': 1 }" />
            <line x1="263.75" y1="37" x2="263.75" y2="311.5" :style="{ stroke: strokeColor, 'stroke-width': 1 }" />
            <line x1="286.75" y1="37" x2="286.75" y2="311.5" :style="{ stroke: strokeColor, 'stroke-width': 1 }" />
            <line x1="309.5" y1="37" x2="309.5" y2="311.5" :style="{ stroke: strokeColor, 'stroke-width': 1 }" />
            <line x1="332.5" y1="37" x2="332.5" y2="302.5" :style="{ stroke: strokeColor, 'stroke-width': 1 }" />
            <line x1="355.25" y1="37" x2="355.25" y2="292.25" :style="{ stroke: strokeColor, 'stroke-width': 1 }" />
            <line x1="378.25" y1="37" x2="378.25" y2="281.75" :style="{ stroke: strokeColor, 'stroke-width': 1 }" />
            <line x1="401" y1="37" x2="401" y2="271.5" :style="{ stroke: strokeColor, 'stroke-width': 1 }" />
            <line x1="423.75" y1="37" x2="423.75" y2="261.25" :style="{ stroke: strokeColor, 'stroke-width': 1 }" />
            <line x1="446.75" y1="37" x2="446.75" y2="251" :style="{ stroke: strokeColor, 'stroke-width': 1 }" />
            <line x1="469.5" y1="37" x2="469.5" y2="240.75" :style="{ stroke: strokeColor, 'stroke-width': 1 }" />
            <line x1="492.5" y1="37" x2="492.5" y2="230.5" :style="{ stroke: strokeColor, 'stroke-width': 1 }" />
            <line x1="515.25" y1="37" x2="515.25" y2="220.25" :style="{ stroke: strokeColor, 'stroke-width': 1 }" />
            <line x1="538.25" y1="37" x2="538.25" y2="209.75" :style="{ stroke: strokeColor, 'stroke-width': 1 }" />
            <line x1="549.5" y1="37" x2="549.5" y2="168.5" :style="{ stroke: strokeColor, 'stroke-width': 1 }" />
            <line x1="561.25" y1="37" x2="561.25" y2="123.5" :style="{ stroke: strokeColor, 'stroke-width': 1 }" />
            <line x1="572.5" y1="37" x2="572.5" y2="80" :style="{ stroke: strokeColor, 'stroke-width': 1 }" />

            <!-- 内部横线 -->
            <line x1="-3" y1="88" x2="570.75" y2="88"
              :style="{ stroke: strokeColor, 'stroke-width': 1, 'stroke-dasharray': '12 3 5 3' }" />
            <line x1="105.75" y1="145.5" x2="555.5" y2="145.5"
              :style="{ stroke: strokeColor, 'stroke-width': 1, 'stroke-dasharray': '12 3 5 3' }" />
            <line x1="147.25" y1="202.75" x2="540.5" y2="202.75"
              :style="{ stroke: strokeColor, 'stroke-width': 1, 'stroke-dasharray': '12 3 5 3' }" />
            <line x1="184" y1="246.25" x2="457.5" y2="246.25"
              :style="{ stroke: strokeColor, 'stroke-width': 1, 'stroke-dasharray': '12 3 5 3' }" />

            <!-- 高程 -->
            <g>
              <line x1="610" y1="88" x2="670" y2="88" :style="{ stroke: strokeColor, 'stroke-width': 2 }" />
              <text x="640" y="81" text-anchor="middle" font-size="12" :fill="textColor">1840m</text>
            </g>
            <g>
              <line x1="610" y1="145.5" x2="670" y2="145.5" :style="{ stroke: strokeColor, 'stroke-width': 2 }" />
              <text x="640" y="138.5" text-anchor="middle" font-size="12" :fill="textColor">1820m</text>
            </g>
            <g>
              <line x1="610" y1="202.75" x2="670" y2="202.75" :style="{ stroke: strokeColor, 'stroke-width': 2 }" />
              <text x="640" y="195.75" text-anchor="middle" font-size="12" :fill="textColor">1800m</text>
            </g>
            <g>
              <line x1="610" y1="246.25" x2="670" y2="246.25" :style="{ stroke: strokeColor, 'stroke-width': 2 }" />
              <text x="640" y="239.25" text-anchor="middle" font-size="12" :fill="textColor">1785m</text>
            </g>

            <g>
              <line x1="610" y1="311.5" x2="670" y2="311.5" :style="{ stroke: strokeColor, 'stroke-width': 2 }" />
              <text x="640" y="304.5" text-anchor="middle" font-size="12" :fill="textColor">1760m</text>
            </g>

            <!--斜线 -->
            <line x1="105.5" y1="171.5" x2="120.75" y2="171.5" :style="{ stroke: strokeColor, 'stroke-width': 1 }" />
            <line x1="120.75" y1="171.5" x2="239.25" y2="311.5" :style="{ stroke: strokeColor, 'stroke-width': 1 }" />
            <line x1="239.25" y1="311.5" x2="312.5" y2="311.5" :style="{ stroke: strokeColor, 'stroke-width': 1 }" />
            <line x1="312.5" y1="311.5" x2="538.75" y2="209.5" :style="{ stroke: strokeColor, 'stroke-width': 1 }" />
            <line x1="538.75" y1="209.5" x2="584" y2="37" :style="{ stroke: strokeColor, 'stroke-width': 1 }" />

            <!--斜线-222 -->
            <line x1="121" y1="172" x2="108.25" y2="182.75" :style="{ stroke: strokeColor, 'stroke-width': 1 }" />
            <line x1="129.5" y1="182" x2="119" y2="190.75"
              :style="{ stroke: strokeColor, 'stroke-width': 1, 'stroke-dasharray': '5 3' }" />
            <line x1="143.75" y1="198.75" x2="133.25" y2="207.95"
              :style="{ stroke: strokeColor, 'stroke-width': 1, 'stroke-dasharray': '5 3' }" />
            <line x1="158" y1="215.5" x2="147.25" y2="224.5"
              :style="{ stroke: strokeColor, 'stroke-width': 1, 'stroke-dasharray': '5 3' }" />
            <line x1="172.25" y1="232.5" x2="161.75" y2="241.5"
              :style="{ stroke: strokeColor, 'stroke-width': 1, 'stroke-dasharray': '5 3' }" />
            <line x1="186.5" y1="249.25" x2="176" y2="258.25"
              :style="{ stroke: strokeColor, 'stroke-width': 1, 'stroke-dasharray': '5 3' }" />
            <line x1="200.5" y1="266.25" x2="190" y2="275.25"
              :style="{ stroke: strokeColor, 'stroke-width': 1, 'stroke-dasharray': '5 3' }" />
            <line x1="214.75" y1="283.25" x2="204.25" y2="292.25"
              :style="{ stroke: strokeColor, 'stroke-width': 1, 'stroke-dasharray': '5 3' }" />
            <line x1="229" y1="300" x2="218.5" y2="309"
              :style="{ stroke: strokeColor, 'stroke-width': 1, 'stroke-dasharray': '5 3' }" />
            <line x1="246.75" y1="311.5" x2="246.75" y2="325.75"
              :style="{ stroke: strokeColor, 'stroke-width': 1, 'stroke-dasharray': '5 3' }" />
            <line x1="275.25" y1="311.5" x2="275.25" y2="325.75"
              :style="{ stroke: strokeColor, 'stroke-width': 1, 'stroke-dasharray': '5 3' }" />
            <line x1="303.75" y1="311.5" x2="303.75" y2="325.75"
              :style="{ stroke: strokeColor, 'stroke-width': 1, 'stroke-dasharray': '5 3' }" />
            <line x1="325" y1="305.75" x2="330.75" y2="318.5"
              :style="{ stroke: strokeColor, 'stroke-width': 1, 'stroke-dasharray': '5 3' }" />
            <line x1="347.75" y1="295.75" x2="353.5" y2="308.5"
              :style="{ stroke: strokeColor, 'stroke-width': 1, 'stroke-dasharray': '5 3' }" />
            <line x1="370.5" y1="285.75" x2="376.25" y2="298.25"
              :style="{ stroke: strokeColor, 'stroke-width': 1, 'stroke-dasharray': '5 3' }" />
            <line x1="393" y1="275.25" x2="398.75" y2="288"
              :style="{ stroke: strokeColor, 'stroke-width': 1, 'stroke-dasharray': '5 3' }" />
            <line x1="415.5" y1="265.25" x2="421.5" y2="277.75"
              :style="{ stroke: strokeColor, 'stroke-width': 1, 'stroke-dasharray': '5 3' }" />
            <line x1="438.25" y1="255" x2="444" y2="267.5"
              :style="{ stroke: strokeColor, 'stroke-width': 1, 'stroke-dasharray': '5 3' }" />
            <line x1="461" y1="245" x2="466.75" y2="257.5"
              :style="{ stroke: strokeColor, 'stroke-width': 1, 'stroke-dasharray': '5 3' }" />
            <line x1="483.5" y1="234.5" x2="489.25" y2="247.25"
              :style="{ stroke: strokeColor, 'stroke-width': 1, 'stroke-dasharray': '5 3' }" />
            <line x1="506" y1="224.5" x2="512" y2="237"
              :style="{ stroke: strokeColor, 'stroke-width': 1, 'stroke-dasharray': '5 3' }" />
            <line x1="528.75" y1="214.5" x2="534.5" y2="226.75"
              :style="{ stroke: strokeColor, 'stroke-width': 1, 'stroke-dasharray': '5 3' }" />
            <line x1="541.5" y1="199.25" x2="552.25" y2="202.25"
              :style="{ stroke: strokeColor, 'stroke-width': 1, 'stroke-dasharray': '5 3' }" />
            <line x1="547.75" y1="176" x2="558.5" y2="179"
              :style="{ stroke: strokeColor, 'stroke-width': 1, 'stroke-dasharray': '5 3' }" />
            <line x1="553.75" y1="152.75" x2="564.5" y2="155.5"
              :style="{ stroke: strokeColor, 'stroke-width': 1, 'stroke-dasharray': '5 3' }" />
            <line x1="560" y1="129.5" x2="570.5" y2="132.25"
              :style="{ stroke: strokeColor, 'stroke-width': 1, 'stroke-dasharray': '5 3' }" />
            <line x1="566" y1="106.25" x2="576.75" y2="109.25"
              :style="{ stroke: strokeColor, 'stroke-width': 1, 'stroke-dasharray': '5 3' }" />
            <line x1="572" y1="83" x2="579" y2="85"
              :style="{ stroke: strokeColor, 'stroke-width': 1, 'stroke-dasharray': '5 3' }" />
            <line x1="578.25" y1="59.75" x2="585.25" y2="61.75"
              :style="{ stroke: strokeColor, 'stroke-width': 1, 'stroke-dasharray': '5 3' }" />

            <!-- 传感器点 -->
            <g class="sensor-group" @mouseover="showTooltip($event, 'P1', sensorValues.P1)" @mouseleave="hideTooltip"
              @click="navigateToSensor('P1')">
              <circle class="sensor-point" cx="2" cy="92.5" r="5" :fill="sensorStatus.P1.color" />
              <text class="sensor-text" x="4" y="90.5" font-size="16" fill="rgb(34, 136, 255)"
                font-family="Arial, sans-serif">P1</text>
            </g>
            <g class="sensor-group" @mouseover="showTooltip($event, 'PD-1', sensorValues['PD-1'])"
              @mouseleave="hideTooltip" @click="navigateToSensor('PD-1')">
              <circle class="sensor-point" cx="48.25" cy="93.25" r="5" :fill="sensorStatus['PD-1'].color" />
              <text class="sensor-text" x="50.25" y="91.25" font-size="16" fill="rgb(34, 136, 255)"
                font-family="Arial, sans-serif">PD-1</text>
            </g>
            <g class="sensor-group" @mouseover="showTooltip($event, 'P2', sensorValues.P2)" @mouseleave="hideTooltip"
              @click="navigateToSensor('P2')">
              <circle class="sensor-point" cx="107.25" cy="90.25" r="5" :fill="sensorStatus.P2.color" />
              <text class="sensor-text" x="109.25" y="88.25" font-size="16" fill="rgb(34, 136, 255)"
                font-family="Arial, sans-serif">P2</text>
            </g>
            <g class="sensor-group" @mouseover="showTooltip($event, 'P3', sensorValues.P3)" @mouseleave="hideTooltip"
              @click="navigateToSensor('P3')">
              <circle class="sensor-point" cx="110" cy="168.5" r="5" :fill="sensorStatus.P3.color" />
              <text class="sensor-text" x="112" y="166.5" font-size="16" fill="rgb(34, 136, 255)"
                font-family="Arial, sans-serif">P3</text>
            </g>
            <g class="sensor-group" @mouseover="showTooltip($event, 'PA-4', sensorValues['PA-4'])"
              @mouseleave="hideTooltip" @click="navigateToSensor('PA-4')">
              <circle class="sensor-point" cx="143.75" cy="196.25" r="5" :fill="sensorStatus['PA-4'].color" />
              <text class="sensor-text" x="145.75" y="194.25" font-size="16" fill="rgb(34, 136, 255)"
                font-family="Arial, sans-serif">PA-4</text>
            </g>
            <g class="sensor-group" @mouseover="showTooltip($event, 'P4', sensorValues.P4)" @mouseleave="hideTooltip"
              @click="navigateToSensor('P4')">
              <circle class="sensor-point" cx="183.25" cy="242.25" r="5" :fill="sensorStatus.P4.color" />
              <text class="sensor-text" x="185.25" y="240.25" font-size="16" fill="rgb(34, 136, 255)"
                font-family="Arial, sans-serif">P4</text>
            </g>
            <g class="sensor-group" @mouseover="showTooltip($event, 'PE-1', sensorValues['PE-1'])"
              @mouseleave="hideTooltip" @click="navigateToSensor('PE-1')">
              <circle class="sensor-point" cx="225.75" cy="293.5" r="5" :fill="sensorStatus['PE-1'].color" />
              <text class="sensor-text" x="227.75" y="291.5" font-size="16" fill="rgb(34, 136, 255)"
                font-family="Arial, sans-serif">PE-1</text>
            </g>
            <g class="sensor-group" @mouseover="showTooltip($event, 'P5', sensorValues.P5)" @mouseleave="hideTooltip"
              @click="navigateToSensor('P5')">
              <circle class="sensor-point" cx="237.75" cy="307.25" r="5" :fill="sensorStatus.P5.color" />
              <text class="sensor-text" x="239.75" y="305.25" font-size="16" fill="rgb(34, 136, 255)"
                font-family="Arial, sans-serif">P5</text>
            </g>
            <g class="sensor-group" @mouseover="showTooltip($event, 'PB-5', sensorValues['PB-5'])"
              @mouseleave="hideTooltip" @click="navigateToSensor('PB-5')">
              <circle class="sensor-point" cx="296.5" cy="308.75" r="5" :fill="sensorStatus['PB-5'].color" />
              <text class="sensor-text" x="276.5" y="304.75" font-size="16" fill="rgb(34, 136, 255)"
                font-family="Arial, sans-serif">PB-5</text>
            </g>
            <g class="sensor-group" @mouseover="showTooltip($event, 'P6', sensorValues.P6)" @mouseleave="hideTooltip"
              @click="navigateToSensor('P6')">
              <circle class="sensor-point" cx="314" cy="307.75" r="5" :fill="sensorStatus.P6.color" />
              <text class="sensor-text" x="316" y="305.75" font-size="16" fill="rgb(34, 136, 255)"
                font-family="Arial, sans-serif">P6</text>
            </g>
            <g class="sensor-group" @mouseover="showTooltip($event, 'P7', sensorValues.P7)" @mouseleave="hideTooltip"
              @click="navigateToSensor('P7')">
              <circle class="sensor-point" cx="389" cy="271.75" r="5" :fill="sensorStatus.P7.color" />
              <text class="sensor-text" x="391" y="269.75" font-size="16" fill="rgb(34, 136, 255)"
                font-family="Arial, sans-serif">P7</text>
            </g>
            <g class="sensor-group" @mouseover="showTooltip($event, 'PC-7', sensorValues['PC-7'])"
              @mouseleave="hideTooltip" @click="navigateToSensor('PC-7')">
              <circle class="sensor-point" cx="458.5" cy="240.75" r="5" :fill="sensorStatus['PC-7'].color" />
              <text class="sensor-text" x="460.5" y="238.75" font-size="16" fill="rgb(34, 136, 255)"
                font-family="Arial, sans-serif">PC-7</text>
            </g>
            <g class="sensor-group" @mouseover="showTooltip($event, 'P8', sensorValues.P8)" @mouseleave="hideTooltip"
              @click="navigateToSensor('P8')">
              <circle class="sensor-point" cx="535" cy="206.75" r="5" :fill="sensorStatus.P8.color" />
              <text class="sensor-text" x="537" y="204.75" font-size="16" fill="rgb(34, 136, 255)"
                font-family="Arial, sans-serif">P8</text>
            </g>
            <g class="sensor-group" @mouseover="showTooltip($event, 'P9', sensorValues.P9)" @mouseleave="hideTooltip"
              @click="navigateToSensor('P9')">
              <circle class="sensor-point" cx="551.5" cy="141" r="5" :fill="sensorStatus.P9.color" />
              <text class="sensor-text" x="553.5" y="139" font-size="16" fill="rgb(34, 136, 255)"
                font-family="Arial, sans-serif">P9</text>
            </g>
            <g class="sensor-group" @mouseover="showTooltip($event, 'P10', sensorValues.P10)" @mouseleave="hideTooltip"
              @click="navigateToSensor('P10')">
              <circle class="sensor-point" cx="566.5" cy="88.25" r="5" :fill="sensorStatus.P10.color" />
              <text class="sensor-text" x="568.5" y="86.25" font-size="16" fill="rgb(34, 136, 255)"
                font-family="Arial, sans-serif">P10</text>
            </g>
          </svg>
          <div v-if="tooltip.visible" :style="{
              position: 'absolute',
              left: tooltip.svgX,
              top: tooltip.svgY,
              background: isDark ? '#333' : '#fff',
              border: isDark ? '1px solid #ccc' : '1px solid #ccc',
              padding: '5px',
              borderRadius: '8px',
              zIndex: 1000
            }">
            <p>渗压计状态: <el-tag :type="tooltip.status" size="small">{{ tooltip.statusText }}</el-tag></p>
            <p>当前渗压值: <span :style="{ color: tooltip.valueColor }">{{ tooltip.value }} KPa</span> </p>
          </div>
          <!-- 导出数据弹窗 -->
          <el-dialog v-model="exportDialog.visible" title="导出测点数据" width="600px" :close-on-click-modal="false"
            :close-on-press-escape="false">
            <div class="export-dialog-content">
              <el-form :model="exportDialog" label-width="100px">
                <el-form-item label="时间范围">
                  <el-select v-model="exportDialog.timeRange" placeholder="请选择时间范围" style="width: 100%">
                    <el-option v-for="range in exportTimeRanges" :key="range.text" :label="range.text"
                      :value="range.text" />
                  </el-select>
                </el-form-item>
                <el-form-item label="数据格式">
                  <el-radio-group v-model="exportDialog.format">
                    <el-radio-button label="csv">CSV</el-radio-button>
                    <el-radio-button label="excel">Excel</el-radio-button>
                    <el-radio-button label="json">JSON</el-radio-button>
                  </el-radio-group>
                </el-form-item>
                <el-form-item label="测点选择">
                  <div class="points-selection">
                    <div class="selection-header">
                      <el-button type="primary" link @click="selectAllPoints">全选</el-button>
                      <el-button type="primary" link @click="unselectAllPoints">取消全选</el-button>
                    </div>
                    <el-checkbox-group v-model="exportDialog.selectedPoints">
                      <el-row :gutter="20">
                        <el-col :span="6" v-for="point in measurePoints" :key="point.value">
                          <el-checkbox :label="point.value" border>
                            {{ point.label }}
                          </el-checkbox>
                        </el-col>
                      </el-row>
                    </el-checkbox-group>
                  </div>
                </el-form-item>
              </el-form>
            </div>
            <template #footer>
              <div class="dialog-footer">
                <el-button @click="exportDialog.visible = false">取消</el-button>
                <el-button type="primary" @click="handleExportData" :loading="exportDialog.loading"
                  :disabled="!isExportFormValid">
                  确定导出
                </el-button>
              </div>
            </template>
          </el-dialog>
          <!-- 阈值设置弹窗 -->
          <el-dialog v-model="thresholdDialog.visible" title="渗压计阈值设置" width="700px" :close-on-click-modal="false"
            :close-on-press-escape="false">
            <div class="threshold-dialog-content">
              <el-form :model="thresholdDialog" label-width="100px">
                <el-form-item label="测点选择">
                  <el-select v-model="thresholdDialog.selectedPoint" placeholder="请选择测点" style="width: 100%"
                    @change="handlePointSelect">
                    <el-option v-for="point in measurePoints" :key="point.value" :label="point.label"
                      :value="point.value" />
                  </el-select>
                </el-form-item>

                <template v-if="thresholdDialog.selectedPoint">
                  <el-form-item label="预警阈值">
                    <el-input-number v-model="thresholdDialog.warning" :min="0" :max="thresholdDialog.danger"
                      :precision="4" :step="0.0001" style="width: 180px" />
                    <span class="threshold-unit">KPa</span>
                    <el-tag type="warning" effect="light" class="threshold-tag">超过该值将触发预警</el-tag>
                  </el-form-item>

                  <el-form-item label="报警阈值">
                    <el-input-number v-model="thresholdDialog.danger" :min="thresholdDialog.warning" :precision="4"
                      :step="0.0001" style="width: 180px" />
                    <span class="threshold-unit">KPa</span>
                    <el-tag type="danger" effect="light" class="threshold-tag">超过该值将触发报警</el-tag>
                  </el-form-item>

                  <el-form-item label="当前状态">
                    <el-descriptions :column="1" border>
                      <el-descriptions-item label="当前渗压值">
                        <span :style="{ color: getCurrentValueColor() }">
                          {{ getCurrentValue() }} KPa
                        </span>
                      </el-descriptions-item>
                      <el-descriptions-item label="状态">
                        <el-tag :type="getCurrentStatus().type" size="small">
                          {{ getCurrentStatus().text }}
                        </el-tag>
                      </el-descriptions-item>
                    </el-descriptions>
                  </el-form-item>
                </template>
              </el-form>
            </div>
            <template #footer>
              <div class="dialog-footer">
                <el-button @click="thresholdDialog.visible = false">取消</el-button>
                <el-button type="primary" @click="handleSaveThresholds" :loading="thresholdDialog.loading"
                  :disabled="!thresholdDialog.selectedPoint">
                  保存设置
                </el-button>
              </div>
            </template>
          </el-dialog>
        </div>
      </el-card>
      <el-card class="mt">
        <template #header>
          <h1>实时数据流</h1>
        </template>
        <div class="real-time-list">
          <el-scrollbar height="450px">
            <div v-for="item in realTimeData" :key="item.timestamp" class="real-time-item">
              <div class="data-row">
                <div class="time-info">
                  <el-icon>
                    <Timer />
                  </el-icon>
                  <span>{{ new Date(item.lastUpdate).toLocaleString() }}</span>
                </div>
                <div class="sensor-info">
                  <span class="sensor-name" :style="isDark ? { color: '#fff' } : {}">{{ item.sensorId }}</span>
                  <el-tag :type="getSensorStatus(item.sensorId, item.value).status" size="small">
                    {{ getSensorStatus(item.sensorId, item.value).statusText }}
                  </el-tag>
                </div>
                <div class="value-info">
                  <span :style="isDark ? { color: '#fff' } : {}">渗透压力值:</span>
                  <span :style="{ color: getSensorStatus(item.sensorId, item.value).valueColor }">
                    {{ item.value }} KPa
                  </span>
                  <el-tooltip effect="dark" placement="top">
                    <template #content>
                      <div>变化率: {{ item.changeRate > 0 ? '+' : ''}}{{ item.changeRate }} KPa/d</div>
                      <div>最后更新: {{ Math.floor((new Date().getTime() - item.lastUpdate) / 60000) }}分钟前</div>
                    </template>
                    <el-tag size="small"
                      :type="item.trend === 'up' ? 'danger' : item.trend === 'down' ? 'warning' : 'info'"
                      class="trend-tag">
                      <el-icon>
                        <CaretTop v-if="item.trend === 'up'" />
                        <CaretBottom v-if="item.trend === 'down'" />
                        <Remove v-if="item.trend === 'stable'" />
                      </el-icon>
                    </el-tag>
                  </el-tooltip>
                </div>
              </div>
            </div>
          </el-scrollbar>
        </div>
      </el-card>
    </el-col>

    <!-- 右侧面板 -->
    <el-col :span="13">
      <el-row :gutter="20">
        <!-- 告警概览 -->
        <el-col :span="14">
          <el-card style="height: 100%;">
            <template #header>
              <h1>告警概览</h1>
            </template>
            <div class="chart" ref="chartRef" style="width:100%">
            </div>
          </el-card>
        </el-col>

        <!-- 快捷操作 -->
        <el-col :span="10">
          <el-card class="quick" style="height: 100%;">
            <template #header>
              <div class="card-header">
                <h1>快捷操作</h1>
              </div>
            </template>
            <div>
              <el-row :gutter="20">
                <el-col :span="24" class="mb">
                  <el-card shadow="hover" class="action-card">
                    <template #header>
                      <div class="action-header">
                        <el-icon>
                          <DataAnalysis />
                        </el-icon>
                        <span :style="isDark ? { color: '#fff' } : {}">数据分析</span>
                      </div>
                    </template>
                    <div class="action-content">
                      <el-button type="primary" @click="showDataAnalysis" plain>
                        <el-icon>
                          <TrendCharts />
                        </el-icon>趋势分析
                      </el-button>
                      <el-button type="success" @click="exportData" plain>
                        <el-icon>
                          <Document />
                        </el-icon>导出数据
                      </el-button>
                    </div>
                  </el-card>
                </el-col>
                <el-col :span="24">
                  <el-card shadow="hover" class="action-card">
                    <template #header>
                      <div class="action-header">
                        <el-icon>
                          <Warning />
                        </el-icon>
                        <span :style="isDark ? { color: '#fff' } : {}">预警管理</span>
                      </div>
                    </template>
                    <div class="action-content">
                      <el-button type="warning" @click="configureThresholds" plain>
                        <el-icon>
                          <Setting />
                        </el-icon>阈值设置
                      </el-button>
                      <el-button type="danger" @click="viewAlarmHistory" plain>
                        <el-icon>
                          <Clock />
                        </el-icon>历史记录
                      </el-button>
                    </div>
                  </el-card>
                </el-col>
              </el-row>
            </div>
          </el-card>
        </el-col>
      </el-row>
      <el-card class="mt">
        <template #header>
          <div class="card-header">
            <h1>报警列表</h1>
          </div>
        </template>
        <el-table :data="alarmList" style="width: 100%; height: 450px" :border="true" stripe>
          <el-table-column prop="sensorId" label="设计编号" min-width="12%" />
          <el-table-column prop="location" label="位置" min-width="15%" />
          <el-table-column prop="predictedValue" label="预测值" min-width="15%">
            <template #default="scope">
              <span :class="{ 'danger-value': scope.row.predictedValue > scope.row.threshold }">
                {{ scope.row.predictedValue }} KPa
              </span>
            </template>
          </el-table-column>
          <el-table-column prop="threshold" label="阈值" min-width="15%">
            <template #default="scope">
              {{ scope.row.threshold }} KPa
            </template>
          </el-table-column>
          <el-table-column prop="triggerTime" label="触发时间" min-width="20%" />
          <el-table-column prop="status" label="状态" min-width="10%">
            <template #default="scope">
              <el-tag :type="getStatusType(scope.row.status)" size="small">
                {{ scope.row.status }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column label="操作" min-width="13%" align="center">
            <template #default="scope">
              <div class="operation-buttons">
                <el-button type="primary" link size="small" @click="handleAlarm(scope.row)"
                  :disabled="scope.row.status === '已处理'">
                  处理
                </el-button>
                <el-divider direction="vertical" />
                <el-button type="primary" link size="small" @click="viewAlarmDetail(scope.row)">
                  详情
                </el-button>
              </div>
            </template>
          </el-table-column>
        </el-table>
      </el-card>
    </el-col>
  </el-row>
</template>

<script setup>
  import { ref, reactive, computed, watch, onMounted, onBeforeUnmount } from "vue";
  import { useRouter } from 'vue-router';
  import { 
    Timer, CaretTop, CaretBottom, Remove,
    DataAnalysis, TrendCharts, Document,
    Setting, Search, WarningFilled, CircleCheck
  } from '@element-plus/icons-vue';
  import { ElMessage, ElMessageBox } from 'element-plus'
  import router from '@/router'
  import { useTabsStore } from '@/store/tabs'
  import * as echarts from 'echarts';
  import { useDark } from '@vueuse/core'

  // 是否为暗黑模式
  const isDark = useDark()
  watch(isDark, () => {
    
  })

  const tabsStore = useTabsStore();
  const { addTab, setCurrentTab } = tabsStore

  const chartRef = ref(null);
  let myChart = null;

  // 动态颜色计算
  const strokeColor = computed(() => isDark.value ? '#dcdcdc' : '#000000');
  const textColor = computed(() => isDark.value ? '#dcdcdc' : '#000000');

  // 监听暗黑模式变化
  watch(isDark, () => {
    updateSvgColors();
    updateChart();
  });

  // 更新 SVG 颜色的函数
  function updateSvgColors() {
    const svgElements = document.querySelectorAll('line, polyline');
    const textElements = document.querySelectorAll('text:not(.sensor-text)');
    
    svgElements.forEach(element => {
      if (!element.closest('.sensor-group')) {  // 不更新传感器组内的线条颜色
        element.style.stroke = strokeColor.value;
      }
    });
    
    textElements.forEach(element => {
      if (!element.closest('.sensor-group')) {  // 不更新传感器组内的文本颜色
        element.setAttribute('fill', textColor.value);
      }
    });
  }

  // 在组件挂载后更新颜色
  onMounted(() => {
    updateSvgColors();
  });

  // 传感器阈值配置
  const sensorThresholds = {
    'P1': { warning: 0.0020, danger: 0.0030 },
    'PD-1': { warning: 0, danger: 0.002 },
    'P2': { warning: -0.001, danger: 0.000 },
    'P3': { warning: -0.001, danger: 0.001 },
    'PA-4': { warning: 0.012, danger: 0.20 },
    'P4': { warning: 0.013, danger: 0.22 },
    'PE-1': { warning: 0.210, danger: 0.260 },
    'P5': { warning: 0.2860, danger: 0.2980 },
    'PB-5': { warning: 0.2750, danger: 0.2850 },
    'P6': { warning: 0.2650, danger: 0.2760 },
    'P7': { warning: 0.001, danger: 0.010 },
    'PC-7': { warning: 0.080, danger: 0.120 },
    'P8': { warning: 0, danger: 0.002 },
    'P9': { warning: 0, danger: 0.002 },
    'P10': { warning: 0.0030, danger: 0.0040 }
  };

  // 获取传感器状态
  function getSensorStatus(sensorId, value) {
    const threshold = sensorThresholds[sensorId];
    if (value >= threshold.danger) {
      return {
        status: 'danger',
        statusText: '危险',
        valueColor: '#F56C6C'
      };
    } else if (value >= threshold.warning) {
      return {
        status: 'warning',
        statusText: '警告',
        valueColor: '#E6A23C'
      };
    } else {
      return {
        status: 'success',
        statusText: '正常',
        valueColor: '#67C23A'
      };
    }
  }

  // 实时数据流
  const realTimeData = ref([
    { 
      timestamp: new Date().getTime(), 
      sensorId: 'P1', 
      value: 0.0018,
      location: '大坝上游坝面',
      depth: '15m',
      trend: 'down', 
      changeRate: -0.0001,
      lastUpdate: new Date().getTime() - 300000
    },
    { 
      timestamp: new Date().getTime(), 
      sensorId: 'PD-1', 
      value: 0.0012,
      location: '大坝上游坝面',
      depth: '15m',
      trend: 'up',
      changeRate: +0.0001,
      lastUpdate: new Date().getTime() - 300000
    },
    { 
      timestamp: new Date().getTime() - 1000, 
      sensorId: 'P2', 
      value: 0.0001,
      location: '大坝中部坝面',
      depth: '20m',
      trend: 'up',
      changeRate: +0.0001,
      lastUpdate: new Date().getTime() - 600000
    },
    { 
      timestamp: new Date().getTime() - 2000, 
      sensorId: 'P3', 
      value: 0.0001,
      location: '大坝下游坝面',
      depth: '25m',
      trend: 'down',
      changeRate: -0.00001,
      lastUpdate: new Date().getTime() - 900000
    },
    { 
      timestamp: new Date().getTime() - 2000, 
      sensorId: 'PA-4', 
      value: 0.0109,
      location: '大坝下游坝面',
      depth: '25m',
      trend: 'up',
      changeRate: +0.0002,
      lastUpdate: new Date().getTime() - 900000 
    },
    { 
      timestamp: new Date().getTime() - 2000, 
      sensorId: 'P4', 
      value: 0.0012,
      location: '大坝下游坝面',
      depth: '25m',
      trend: 'down',
      changeRate: -0.0001,
      lastUpdate: new Date().getTime() - 900000
    },
    { 
      timestamp: new Date().getTime() - 2000, 
      sensorId: 'PE-1', 
      value: 0.1560,
      location: '大坝下游坝面',
      depth: '25m',
      trend: 'down',
      changeRate: -0.0002,
      lastUpdate: new Date().getTime() - 900000
    },
    { 
      timestamp: new Date().getTime() - 2000, 
      sensorId: 'P5', 
      value: 0.3122,
      location: '大坝下游坝面',
      depth: '25m',
      trend: 'up',
      changeRate: +0.0002,
      lastUpdate: new Date().getTime() - 900000
    },
    { 
      timestamp: new Date().getTime() - 2000, 
      sensorId: 'PB-5', 
      value: 0.2525,
      location: '大坝下游坝面',
      depth: '25m',
      trend: 'up',
      changeRate: +0.0001,
      lastUpdate: new Date().getTime() - 900000
    },
    { 
      timestamp: new Date().getTime() - 2000, 
      sensorId: 'P6', 
      value: 0.2507,
      location: '大坝下游坝面',
      depth: '25m',
      trend: 'down',
      changeRate: -0.0002,
      lastUpdate: new Date().getTime() - 900000
    },
    { 
      timestamp: new Date().getTime() - 2000, 
      sensorId: 'P7', 
      value: 0.0005,
      location: '大坝下游坝面',
      depth: '25m',
      trend: 'down',
      changeRate: -0.0002,
      lastUpdate: new Date().getTime() - 900000
    },
    { 
      timestamp: new Date().getTime() - 2000, 
      sensorId: 'PC-7', 
      value: 0.0605,
      location: '大坝下游坝面',
      depth: '25m',
      trend: 'up',
      changeRate: +0.0001,
      lastUpdate: new Date().getTime() - 900000
    },
    { 
      timestamp: new Date().getTime() - 2000, 
      sensorId: 'P8', 
      value: 0.0005,
      location: '大坝下游坝面',
      depth: '25m',
      trend: 'down',
      changeRate: -0.0002,
      lastUpdate: new Date().getTime() - 900000
    },
    { 
      timestamp: new Date().getTime() - 2000, 
      sensorId: 'P9', 
      value: -0.0012,
      location: '大坝下游坝面',
      depth: '25m',
      trend: 'down',
      changeRate: -0.0002,
      lastUpdate: new Date().getTime() - 900000
    },
    { 
      timestamp: new Date().getTime() - 2000, 
      sensorId: 'P10', 
      value: 0.0025,
      location: '大坝下游坝面',
      depth: '25m',
      trend: 'up',
      changeRate: +0.0002,
      lastUpdate: new Date().getTime() - 900000
    }
  ]);

  // 告警统计数据
  const alarmStats = reactive({ normal: 0, warning: 0, danger: 0 });

  function updateAlarmStats() {
    let normal = 0;
    let warning = 0;
    let danger = 0;

    realTimeData.value.forEach(item => {
      const status = getSensorStatus(item.sensorId, item.value).status;
      if (status === 'success') {
        normal++;
      } else if (status === 'warning') {
        warning++;
      } else if (status === 'danger') {
        danger++;
      }
    });

    alarmStats.normal = normal;
    alarmStats.warning = warning;
    alarmStats.danger = danger;
  }
  
  // 告警概览图表
  const initChart = () => {
    if (chartRef.value) {
      myChart = echarts.init(chartRef.value);
      updateChart();

      // 添加窗口大小变化的监听
      window.addEventListener('resize', handleResize);
    }
  }
  
  const updateChart = () => {
    if (!myChart) return;

    const chartOptions = {
      tooltip: {
        trigger: 'item',
        textStyle: {
          fontSize: 16
        }
      },
      legend: {
        orient: 'vertical',
        left: 'left',
        textStyle: {
          fontSize: 14,
          color: 'var(--el-text-color-primary)'
        }
      },
      toolbox: {
        show: true,
        feature: {
          saveAsImage: {
            type: 'png',
            pixelRatio: 2,
            name: '告警概览',
          }
        }
      },
      series: [
        {
          name: '告警概览',
          type: 'pie',
          radius: ['35%', '80%'],
          data: [
            { value: alarmStats.normal, name: '正常' },
            { value: alarmStats.warning, name: '警告' },
            { value: alarmStats.danger, name: '危险' }
          ],
          itemStyle: {
            color: function (params) {
              const colorList = ['#67C23A', '#E6A23C', '#F56C6C'];
              return colorList[params.dataIndex];
            }
          },
          emphasis: {
            itemStyle: {
              shadowBlur: 10,
              shadowOffsetX: 0,
              shadowColor: 'rgba(0, 0, 0, 0.5)'
            },
            label: {
              fontSize: 20,
              color: isDark.value? '#fff' : '#333',
            }
          },
          label: {
            fontSize: 16,
            color: isDark.value? '#fff' : '#333',
          }
        }
      ]
    };

    myChart.setOption(chartOptions);
  }

  const handleResize = () => {
    myChart && myChart.resize();
  }

  // 组件挂载和销毁时的处理
  onMounted(() => {
    updateAlarmStats();
    initChart();
    console.log("realTimeData.value",realTimeData.value);
    console.log("sensorValues",sensorValues);
    console.log("sensorThresholds", sensorThresholds);
    console.log("alarmList", alarmList);
  });

  onBeforeUnmount(() => {
    if (myChart) {
      window.removeEventListener('resize', handleResize);
      myChart.dispose();
      myChart = null;
    }
  });

  // 传感器当前值
  const sensorValues = {
    'P1': 0.0018,
    'PD-1': 0.0010,
    'P2': 0.0001,
    'P3': 0.0001,
    'PA-4': 0.0109,
    'P4': 0.0012,
    'PE-1': 0.1560,
    'P5': 0.3120,
    'PB-5': 0.2525,
    'P6': 0.2507,
    'P7': 0.0005,
    'PC-7': 0.0605,
    'P8': 0.0005,
    'P9': -0.0012,
    'P10': 0.0025
  };

  // 计算每个传感器的状态和颜色
  const sensorStatus = computed(() => {
    const result = {};
    for (const [sensorId, value] of Object.entries(sensorValues)) {
      const status = getSensorStatus(sensorId, value);
      result[sensorId] = {
        ...status,
        color: status.status === 'danger' ? '#F56C6C' : 
               status.status === 'warning' ? '#E6A23C' : 
               '#67C23A'
      };
    }
    return result;
  });

  // 鼠标悬浮时的提示框
  const tooltip = reactive({
    visible: false,
    svgX: 0,
    svgY: 0,
    status: 'success',
    statusText: '正常',
    value: 0,
    valueColor: '#67C23A'
  });

  // 显示和隐藏提示框
  function showTooltip(event, sensorId, value) {
    const svg = event.target.closest('svg');
    const rect = svg.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    
    const status = getSensorStatus(sensorId, value);
    
    tooltip.visible = true;
    tooltip.svgX = `${x + 15}px`;
    tooltip.svgY = `${y + 15}px`;
    tooltip.value = value;
    tooltip.status = status.status;
    tooltip.statusText = status.statusText;
    tooltip.valueColor = status.valueColor;
  }

  // 隐藏提示框
  function hideTooltip() {
    tooltip.visible = false;
  }

  // 趋势分析
  function showDataAnalysis() {
    router.push('/monitor/osmoticpressure')
    addTab("渗透压力数据", '/monitor/osmoticpressure', 'DataLine')
    setCurrentTab('渗透压力数据','/monitor/osmoticpressure')
  }


  // 导出数据相关
  // 导出数据对话框
  const exportDialog = reactive({
    visible: false,
    timeRange: '',
    format: 'csv',
    selectedPoints: [],
    loading: false
  });

  // 导出时间范围选项
  const exportTimeRanges = [
    {
      text: '最近一周',
      value() {
        const end = new Date();
        const start = new Date();
        start.setDate(start.getDate() - 7);
        return { start, end };
      }
    },
    {
      text: '最近一个月',
      value() {
        const end = new Date();
        const start = new Date();
        start.setMonth(start.getMonth() - 1);
        return { start, end };
      }
    },
    {
      text: '最近三个月',
      value() {
        const end = new Date();
        const start = new Date();
        start.setMonth(start.getMonth() - 3);
        return { start, end };
      }
    }
  ];

  // 所有测点列表
  const measurePoints = [
    { label: 'P1', value: 'P1' },
    { label: 'P2', value: 'P2' },
    { label: 'P3', value: 'P3' },
    { label: 'PD-1', value: 'PD-1' },
    { label: 'PA-4', value: 'PA-4' },
    { label: 'PE-1', value: 'PE-1' },
    { label: 'PB-5', value: 'PB-5' },
    { label: 'P4', value: 'P4' },
    { label: 'P5', value: 'P5' },
    { label: 'P6', value: 'P6' },
    { label: 'P7', value: 'P7' },
    { label: 'PC-7', value: 'PC-7' },
    { label: 'P8', value: 'P8' },
    { label: 'P9', value: 'P9' },
    { label: 'P10', value: 'P10' }
  ];

  // 检查导出表单是否有效
  const isExportFormValid = computed(() => {
    return exportDialog.timeRange !== '';
  });

  // 全选/取消全选
  function selectAllPoints() {
    exportDialog.selectedPoints = measurePoints.map(point => point.value);
  }

  function unselectAllPoints() {
    exportDialog.selectedPoints = [];
  }

  // 打开导出对话框
  function exportData() {
    exportDialog.visible = true;
    exportDialog.timeRange = '';
    exportDialog.format = 'csv';
    exportDialog.selectedPoints = [];
    console.log('exportDialog.visible:', exportDialog.visible)
    console.log('exportDialog.visible:', exportDialog.visible)
  }

  // 处理数据导出
  async function handleExportData() {
    if (!isExportFormValid.value) {
      ElMessage.warning('请选择导出时间范围');
      return;
    }

    // 获取时间范围
    const timeRange = exportTimeRanges.find(range => range.text === exportDialog.timeRange)?.value();
    if (!timeRange) {
      ElMessage.error('无效的时间范围');
      return;
    }

    // 准备导出数据
    const exportData = alarmList.map(alarm => ({
      设计编号: alarm.sensorId,
      位置: alarm.location,
      预测值: `${alarm.predictedValue} KPa`,
      阈值: `${alarm.threshold} KPa`,
      触发时间: alarm.triggerTime,
      状态: alarm.status
    }));

    // 根据选择的格式导出
    switch (exportDialog.format) {
      case 'csv':
        exportToCsv(exportData);
        break;
      case 'excel':
        exportToExcel(exportData);
        break;
      case 'json':
        exportToJson(exportData);
        break;
      default:
        ElMessage.error('不支持的导出格式');
    }

    exportDialog.visible = false;
    ElMessage.success('数据导出成功');
  }

  // 导出为CSV
  function exportToCsv(data) {
    const headers = Object.keys(data[0]);
    const csvContent = '\ufeff' + [  // 添加 BOM 头
      headers.join(','),
      ...data.map(row => headers.map(header => {
        const cellValue = row[header] === null || row[header] === undefined ? '' : row[header];
        return `"${cellValue.toString().replace(/"/g, '""')}"`;
      }).join(','))
    ].join('\n');

    downloadFile(csvContent, `报警数据_${new Date().toISOString().split('T')[0]}.csv`, 'text/csv;charset=utf-8');
  }

  // 导出为Excel
  function exportToExcel(data) {
    const headers = Object.keys(data[0]);
    const csvContent = '\ufeff' + [  // 添加 BOM 头
      headers.join('\t'),
      ...data.map(row => headers.map(header => {
        const cellValue = row[header] === null || row[header] === undefined ? '' : row[header];
        return `"${cellValue.toString().replace(/"/g, '""')}"`;
      }).join('\t'))
    ].join('\n');

    downloadFile(csvContent, `报警数据_${new Date().toISOString().split('T')[0]}.xls`, 'application/vnd.ms-excel;charset=utf-8');
  }

  // 导出为JSON
  function exportToJson(data) {
    const jsonContent = '\ufeff' + JSON.stringify(data, null, 2);  // 添加 BOM 头
    downloadFile(jsonContent, `报警数据_${new Date().toISOString().split('T')[0]}.json`, 'application/json;charset=utf-8');
  }

  // 通用下载文件函数
  function downloadFile(content, fileName, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(link.href);  // 清理创建的 URL 对象
  }

  // 阈值设置相关
  const thresholdDialog = reactive({
    visible: false,
    selectedPoint: '',
    warning: 0,
    danger: 0,
    loading: false
  });
  function configureThresholds() {
    thresholdDialog.visible = true;
    thresholdDialog.selectedPoint = '';
    thresholdDialog.warning = 0;
    thresholdDialog.danger = 0;
  }
  // 选择测点时更新阈值
  function handlePointSelect(point) {
    if (point && sensorThresholds[point]) {
      thresholdDialog.warning = sensorThresholds[point].warning;
      thresholdDialog.danger = sensorThresholds[point].danger;
    }
  }
  // 获取当前选中测点的渗压值
  function getCurrentValue() {
    return thresholdDialog.selectedPoint ?
      sensorValues[thresholdDialog.selectedPoint] : 0;
  }
  // 获取当前选中测点的状态颜色
  function getCurrentValueColor() {
    const value = getCurrentValue();
    if (value >= thresholdDialog.danger) {
      return '#F56C6C';
    } else if (value >= thresholdDialog.warning) {
      return '#E6A23C';
    }
    return '#67C23A';
  }
  // 获取当前选中测点的状态
  function getCurrentStatus() {
    const value = getCurrentValue();
    if (value >= thresholdDialog.danger) {
      return { type: 'danger', text: '报警' };
    } else if (value >= thresholdDialog.warning) {
      return { type: 'warning', text: '预警' };
    }
    return { type: 'success', text: '正常' };
  }
  // 保存阈值设置
  async function handleSaveThresholds() {
    if (!thresholdDialog.selectedPoint) {
      ElMessage.warning('请选择测点');
      return;
    }

    thresholdDialog.loading = true;
    try {
      // 保存阈值设置的逻辑
      const thresholdInfo = {
        point: thresholdDialog.selectedPoint,
        warning: thresholdDialog.warning,
        danger: thresholdDialog.danger
      };
      console.log('阈值设置：', thresholdInfo);

      // 更新本地阈值数据
      sensorThresholds[thresholdDialog.selectedPoint] = {
        warning: thresholdDialog.warning,
        danger: thresholdDialog.danger
      };

      await new Promise(resolve => setTimeout(resolve, 1000));
      ElMessage.success('阈值设置已保存');
      thresholdDialog.visible = false;
    } catch (error) {
      ElMessage.error('保存失败，请重试');
    } finally {
      thresholdDialog.loading = false;
    }
  }

  // 查看历史记录
  function viewAlarmHistory() {
    router.push('/alarmmanagement/historyrecord')
    addTab("报警历史记录", '/alarmmanagement/historyrecord', 'Tickets')
    setCurrentTab('报警历史记录','/alarmmanagement/historyrecord')
  }


  // 报警列表
  const alarmList = reactive([
    {
      sensorId: "P5",
      location: "大坝下游坝面",
      predictedValue: 0.3120,
      threshold: 0.2980,
      triggerTime: "2024-02-21 21:30:00",
      status: "未处理",
    },
    {
      sensorId: "PE-1",
      location: "大坝下游坝面",
      predictedValue: 0.2650,
      threshold: 0.2600,
      triggerTime: "2024-02-21 21:15:00",
      status: "处理中",
    },
    {
      sensorId: "P6",
      location: "大坝下游坝面",
      predictedValue: 0.2850,
      threshold: 0.2760,
      triggerTime: "2024-02-21 21:00:00",
      status: "未处理",
    },
    {
      sensorId: "PB-5",
      location: "大坝下游坝面",
      predictedValue: 0.2920,
      threshold: 0.2850,
      triggerTime: "2024-02-21 20:45:00",
      status: "已处理",
    },
    {
      sensorId: "P4",
      location: "大坝下游坝面",
      predictedValue: 0.2350,
      threshold: 0.2200,
      triggerTime: "2024-02-21 20:30:00",
      status: "未处理",
    },
    {
      sensorId: "PA-4",
      location: "大坝上游坝面",
      predictedValue: 0.2150,
      threshold: 0.2000,
      triggerTime: "2024-02-21 20:15:00",
      status: "处理中",
    },
    {
      sensorId: "P3",
      location: "大坝上游坝面",
      predictedValue: 0.0015,
      threshold: 0.0010,
      triggerTime: "2024-02-21 20:00:00",
      status: "未处理",
    },
    {
      sensorId: "P7",
      location: "大坝下游坝面",
      predictedValue: 0.0150,
      threshold: 0.0100,
      triggerTime: "2024-02-21 19:45:00",
      status: "已处理",
    },
    {
      sensorId: "PC-7",
      location: "大坝下游坝面",
      predictedValue: 0.1350,
      threshold: 0.1200,
      triggerTime: "2024-02-21 19:30:00",
      status: "未处理",
    },
    {
      sensorId: "P2",
      location: "大坝上游坝面",
      predictedValue: 0.0005,
      threshold: 0.0000,
      triggerTime: "2024-02-21 19:20:00",
      status: "处理中",
    },
    {
      sensorId: "P1",
      location: "大坝上游坝面",
      predictedValue: 0.0035,
      threshold: 0.0030,
      triggerTime: "2024-02-21 19:15:00",
      status: "已处理",
    },
    {
      sensorId: "P10",
      location: "大坝上游坝面",
      predictedValue: 0.0045,
      threshold: 0.0040,
      triggerTime: "2024-02-21 19:00:00",
      status: "处理中",
    },
    {
      sensorId: "PD-1",
      location: "大坝上游坝面",
      predictedValue: 0.0025,
      threshold: 0.0020,
      triggerTime: "2024-02-21 18:45:00",
      status: "未处理",
    },
    {
      sensorId: "P8",
      location: "大坝下游坝面",
      predictedValue: 0.0025,
      threshold: 0.0020,
      triggerTime: "2024-02-21 18:30:00",
      status: "已处理",
    },
    {
      sensorId: "P9",
      location: "大坝上游坝面",
      predictedValue: 0.0022,
      threshold: 0.0020,
      triggerTime: "2024-02-21 18:15:00",
      status: "处理中",
    }
  ]);

  // 获取状态类型
  function getStatusType(status) {
    switch (status) {
      case '未处理':
        return 'danger';
      case '处理中':
        return 'warning';
      case '已处理':
        return 'success';
      default:
        return 'info';
    }
  }

  // 处理报警
  function handleAlarm(alarm) {
    ElMessageBox.confirm(
      `确定要处理传感器 ${alarm.sensorId} 的报警吗？`,
      '处理报警',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      }
    )
      .then(() => {
        alarm.status = '处理中';
        ElMessage({
          type: 'success',
          message: '报警已标记为处理中',
        });
      })
      .catch(() => {});
  }

  // 查看报警详情
  function viewAlarmDetail(alarm) {
    ElMessageBox.alert(
      `传感器ID: ${alarm.sensorId}
位置: ${alarm.location}
预测值: ${alarm.predictedValue} KPa
阈值: ${alarm.threshold} KPa
触发时间: ${alarm.triggerTime}
状态: ${alarm.status}`,
      '报警详情',
      {
        confirmButtonText: '确定',
      }
    );
  }

  // 导航到传感器详情页面
  const navigateToSensor = (sensorId) => {
    router.push({
      path: '/monitor/osmoticpressure',
      query: { sensorId }
    });
    addTab("渗透压力数据", '/monitor/osmoticpressure', 'DataLine')
    setCurrentTab("渗透压力数据", '/monitor/osmoticpressure')
  };

</script>

<style scoped>
  .alarm-dashboard {
    height: 100vh;
  }

  .map-placeholder {
    height: 360px;
    background-color: transparent;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px dashed #ccc;
  }

  .chart {
    height: 360px;
  }

  .data-stream li {
    padding: 8px;
    border-bottom: 1px solid #eee;
  }

  .quick-actions {
    padding: 10px 0;
  }

  .action-card {
    height: 100%;
    transition: all 0.3s;
  }

  .action-card:hover {
    transform: translateY(-5px);
  }

  .action-header {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 16px;
    color: #303133;
  }

  .action-content {
    display: flex;
    flex-direction: row;
    gap: 10px;
    padding: 5px;
  }

  .action-content .el-button {
    width: 100%;
    height: 100%;
    justify-content: flex-start;
    padding: 12px 15px;
  }

  .action-content .el-button .el-icon {
    margin-right: 8px;
    font-size: 16px;
  }

  .card-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .real-time-list {
    padding: 0 10px;
  }

  .real-time-item {
    padding: 12px 15px;
    border-bottom: 1px solid #ebeef5;
    transition: all 0.3s;
  }

  .real-time-item:last-child {
    border-bottom: none;
  }

  .real-time-item:hover {
    background-color: var(--el-fill-color-light);
  }

  .data-row {
    display: flex;
    align-items: center;
    gap: 30px;
  }

  .time-info {
    color: #909399;
    font-size: 16px;
    display: flex;
    align-items: center;
    gap: 5px;
    min-width: 180px;
  }

  .sensor-info {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 120px;
  }

  .sensor-name {
    font-weight: bold;
    font-size: 16px;
    color: #303133;
  }

  .value-info {
    color: #303133;
    /* font-weight: bold; */
    font-size: 16px;
    display: flex;
    align-items: center;
    gap: 5px;
  }

  .sensor-group {
    cursor: pointer;
  }

  .sensor-point,
  .sensor-text {
    transition: all 0.3s ease;
  }

  .sensor-group:hover .sensor-point {
    r: 8;
  }

  .sensor-group:hover .sensor-text {
    font-weight: bold;
    font-size: large;
  }

  .trend-tag {
    margin-left: 8px;
  }

  .trend-tag :deep(.el-icon) {
    margin-right: 0;
    font-size: 12px;
  }

  .export-dialog-content {
    max-height: 500px;
    overflow-y: auto;
    padding: 0 20px;
  }

  .points-selection {
    border: 1px solid #DCDFE6;
    border-radius: 4px;
    padding: 15px;
  }

  .selection-header {
    display: flex;
    justify-content: flex-end;
    margin-bottom: 15px;
    padding-bottom: 10px;
    border-bottom: 1px solid #EBEEF5;
  }

  .dialog-tip {
    margin-bottom: 20px;
    color: #606266;
  }

  .export-dialog-content :deep(.el-checkbox) {
    margin-right: 0;
    margin-bottom: 15px;
    width: 100%;
  }

  .export-dialog-content :deep(.el-checkbox__label) {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .dialog-footer {
    text-align: right;
  }

  .threshold-dialog-content {
    max-height: 500px;
    overflow-y: auto;
    padding: 0 20px;
  }

  .threshold-unit {
    margin: 0 10px;
    color: #606266;
  }

  .threshold-tag {
    margin-left: 10px;
  }

  :deep(.el-descriptions__label) {
    width: 120px;
    justify-content: flex-end;
  }

  :deep(.el-descriptions__cell) {
    padding: 12px 20px;
  }

  .danger-value {
    color: #F56C6C;
    font-weight: bold;
  }

  .header-actions {
    display: flex;
    gap: 10px;
  }

  /* 表格样式优化 */
  :deep(.el-table) {
    --el-table-border-color: var(--el-border-color-dark);
    --el-table-header-bg-color: var(--el-fill-color-light);
    font-size: 14px;
  }

  :deep(.el-table th) {
    background-color: var(--el-table-header-bg-color);
    color: #606266;
    font-weight: bold;
  }

  :deep(.el-table td) {
    padding: 8px 0;
  }

  :deep(.el-button--link) {
    padding: 4px 8px;
  }

  .operation-buttons {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  :deep(.el-button--small) {
    padding: 4px 8px;
    margin: 0;
  }

  :deep(.el-divider--vertical) {
    margin: 0 4px;
    height: 1em;
  }

  :deep(.el-table__header) {
    background-color: var(--el-bg-color);
  }

  :deep(.el-table__header-wrapper th.el-table__cell) {
    background-color: var(--el-bg-color);
    color: var(--el-text-color-primary);
  }

  :deep(.el-table__header-wrapper th.el-table__cell > .cell) {
    color: var(--el-text-color-primary);
  }

  :deep(.el-table--border) {
    border-color: var(--el-border-color-dark);
  }

  :deep(.el-table__inner-wrapper) {
    border-color: var(--el-border-color-dark);
  }

  :deep(.el-table__header-wrapper th.el-table__cell) {
    background-color: var(--el-bg-color);
    color: var(--el-text-color-primary);
    border-color: var(--el-border-color-dark);
  }

  :deep(.el-table__body-wrapper td.el-table__cell) {
    border-color: var(--el-border-color-dark);
  }

  :deep(.el-table--enable-row-hover .el-table__body tr:hover > td.el-table__cell) {
    background-color: var(--el-bg-color-darker);
  }

  :deep(.el-table__row) {
    background-color: var(--el-bg-color);
  }

  :deep(.el-table__row--striped) {
    background-color: var(--el-bg-color-dark);
  }

  .warning-container {
    padding: 20px;
  }

  .warning-header {
    margin-bottom: 25px;
    text-align: center;
  }

  .warning-items-container {
    display: flex;
    flex-wrap: wrap;
    gap: 15px;
  }

  .warning-item {
    border-radius: 8px;
    overflow: hidden;
    background: var(--el-bg-color);
    box-shadow: var(--el-box-shadow-light);
    transition: all 0.3s ease;
    width: calc(50% - 7.5px);
    flex: 0 0 calc(50% - 7.5px)
  }

  .warning-item:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.15);
  }

  .warning-item-header {
    padding: 12px 15px;
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .header-content {
    flex: 1;
  }

  .warning-icon {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .warning-icon i {
    color: white;
    font-size: 14px;
  }

  .sensor-name {
    font-weight: bold;
    font-size: 16px;
    margin-right: 8px;
  }

  .sensor-location {
    color: #909399;
    font-size: 14px;
  }

  .sensor-details {
    padding-left: 34px;
  }

  .value-row, .trend-row {
    display: flex;
    align-items: center;
    margin-bottom: 8px;
  }

  .label {
    color: #606266;
    width: 80px;
    font-size: 14px;
  }

  .value {
    font-size: 14px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .status-tag {
    padding: 2px 8px;
    border-radius: 4px;
    font-size: 12px;
  }

  .trend-icon {
    font-size: 16px;
    font-weight: bold;
  }

  .change-rate {
    color: #606266;
  }

  :deep(.custom-message-box) {
    width: auto;
    max-width: 95%;
    border-radius: 8px;
    background: var(--el-bg-color);
    border: 1px solid var(--el-border-color);
  }

  :deep(.custom-message) {
    /* max-height: 400px; */
    overflow-y: auto;
    padding-right: 10px;
    color: var(--el-text-color-primary);
  }

  :deep(.custom-message)::-webkit-scrollbar {
    width: 6px;
  }

  :deep(.custom-message)::-webkit-scrollbar-thumb {
    background-color: var(--el-text-color-disabled);
    border-radius: 3px;
  }

  :deep(.custom-confirm-button) {
    background-color: #F56C6C;
    border-color: #F56C6C;
    padding: 12px 24px;
    font-size: 14px;
    border-radius: 4px;
  }

  :deep(.custom-confirm-button):hover {
    background-color: #f78989;
    border-color: #f78989;
  }

  :deep(.el-message-box__header) {
    display: none;  /* 隐藏默认标题 */
  }
</style>

<style>
  .warning-container {
    padding: 20px;
  }

  .warning-header {
    margin-bottom: 25px;
    text-align: center;
  }

  .warning-items-container {
    display: grid;
    gap: 15px;
  }

  .warning-item {
    border-radius: 8px;
    overflow: hidden;
    background: var(--el-bg-color);
    box-shadow: var(--el-box-shadow-light);
    transition: all 0.3s ease;
  }

  .warning-item:hover {
    transform: translateY(-2px);
    box-shadow: var(--el-box-shadow);
  }

  .warning-item-header {
    padding: 12px 15px;
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .header-content {
    flex: 1;
  }

  .warning-icon {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .warning-icon i {
    color: white;
    font-size: 18px;
  }

  .sensor-name {
    font-weight: bold;
    font-size: 16px;
    color: var(--el-text-color-primary);
    margin-bottom: 4px;
  }

  .sensor-location {
    color: var(--el-text-color-secondary);
    font-size: 13px;
  }

  .status-badge {
    padding: 4px 12px;
    border-radius: 4px;
    color: white;
    font-size: 13px;
  }

  .warning-item-content {
    padding: 15px;
    background: var(--el-bg-color-overlay);
  }

  .info-row {
    display: flex;
    align-items: center;
    margin-bottom: 10px;
  }

  .info-row:last-child {
    margin-bottom: 0;
  }

  .info-label {
    color: var(--el-text-color-regular);
    width: 80px;
    font-size: 14px;
  }

  .info-value {
    font-size: 14px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .trend-icon {
    font-size: 18px;
    font-weight: bold;
  }

  .change-rate {
    color: var(--el-text-color-regular);
  }

  :deep(.custom-message-box) {
    width: 800px;
    max-width: 95%;
    border-radius: 8px;
    background: var(--el-bg-color);
    border: 1px solid var(--el-border-color);
  }

  :deep(.custom-message) {
    max-height: 400px;
    overflow-y: auto;
    padding-right: 10px;
    color: var(--el-text-color-primary);
  }

  :deep(.custom-message)::-webkit-scrollbar {
    width: 6px;
  }

  :deep(.custom-message)::-webkit-scrollbar-thumb {
    background-color: var(--el-text-color-disabled);
    border-radius: 3px;
  }

  :deep(.custom-confirm-button) {
    background-color: #F56C6C;
    border-color: #F56C6C;
    padding: 12px 24px;
    font-size: 14px;
    border-radius: 4px;
  }

  :deep(.custom-confirm-button):hover {
    background-color: #f78989;
    border-color: #f78989;
  }

  :deep(.el-message-box__header) {
    display: none;  /* 隐藏默认标题 */
  }
</style>
