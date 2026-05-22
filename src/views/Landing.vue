<script setup>
import { useRouter } from 'vue-router';

const days = ['Monday' , 'Tuesday' , 'Wednesday' , 'Thrusday', 'Friday' , 'Saturday' , 'Sunday'];
const router = useRouter();


const moveToDay = (day) =>{
    router.replace(`/notes?day=${day}`);
}

</script>

<template>
    <div class="days">
        <div class="dayCard" v-for="day in days" :key="day" @click="() => moveToDay(day)">
            <p>{{ day }}</p>
        </div>
    </div>
</template>

<style scoped>
.days{
    display:grid;
    grid-template-columns: 1fr 1fr 1fr 1fr;
    column-gap: 20px;
}

.dayCard{
    width:100px;
    height:100px;

    background-color: bisque;
    opacity:1;


    transition: background-color 1s , opacity 1s;
}

.dayCard:hover{
    background-color:  rgb(244, 240, 235);
}

.dayCard:active{
    opacity:0.5;
}
</style>