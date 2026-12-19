import { test, expect, Page,request } from '@playwright/test'
import { faker } from '@faker-js/faker';
import {DateTime} from 'luxon'


console.log(faker.internet.email())
console.log(DateTime.now().toFormat("dd-MM-yyyy"))
console.log(DateTime.now().plus({day:2}).toFormat("dd-MM-yyyy"))
