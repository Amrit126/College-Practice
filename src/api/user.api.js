import axios from "axios"
import { APIURL } from "../config"

export async function getAllUser(){
        const response = await axios.get(`${APIURL}`)
        return response.data
}