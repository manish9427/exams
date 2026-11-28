// RRB NTPC (Under Graduate) CBT-1 — 100 questions / 100 marks / 90 minutes
// Indicative split: General Awareness 40, General Intelligence & Reasoning 30,
// Numerical Ability 30. Negative marking: 1/3 for each wrong answer.
import { QUESTIONS as SM_QUESTIONS } from './stationMaster.js'

export const SECTIONS = [
  { id: 'ga', name: 'General Awareness', short: 'GA', topics: ['History & polity', 'Geography & environment', 'Railway facts & records', 'Static GK and current affairs'] },
  { id: 'reasoning', name: 'General Intelligence & Reasoning', short: 'Reasoning', topics: ['Syllogism & assumptions', 'Blood relations & family tree', 'Binary logic & puzzles', 'Analogy, series & coding-decoding', 'Ranking & arrangements', 'Clocks & calendars'] },
  { id: 'maths', name: 'Numerical Ability', short: 'Maths', topics: ['Number system & LCM/HCF', 'Ratio, average & percentage', 'Profit, loss & discount', 'Time, speed, distance & work', 'Algebra & progressions', 'Geometry, mensuration & statistics'] },
]

const GA_QUESTIONS = [
  {
    id: 1, section: 'ga', text: `The headquarters of the South Eastern Railway zone is located at which city?`,
    options: [`Chennai`, `Kolkata`, `Mumbai`, `Secunderabad`], answer: 1,
    explanation: `South Eastern Railway (SER) is headquartered at Kolkata; it was formed in 1955 out of the Bengal Nagpur Railway.`,
  },
  {
    id: 2, section: 'ga', text: `The first passenger railway line in India (1853) ran between which two places?`,
    options: [`Mumbai and Thane`, `Delhi and Agra`, `Kolkata and Howrah`, `Madras and Arcot`], answer: 0,
    explanation: `The first railway line, about 34 km long, opened between Bombay (Mumbai) and Thane on 16 April 1853.`,
  },
  {
    id: 3, section: 'ga', text: `Which is the longest railway platform in India?`,
    options: [`Howrah Junction`, `Kumbakonam`, `Gorakhpur Junction`, `New Delhi`], answer: 2,
    explanation: `Gorakhpur Junction has India's longest platform, about 1,365 metres after its extension.`,
  },
  {
    id: 4, section: 'ga', text: `What is the width of broad gauge track used on most Indian railway routes?`,
    options: [`762 mm`, `1,000 mm`, `1,435 mm`, `1,676 mm`], answer: 3,
    explanation: `Indian broad gauge is 1,676 mm; metre gauge is 1,000 mm and narrow gauge is 762 mm.`,
  },
  {
    id: 5, section: 'ga', text: `The Kalka–Shimla Railway is an example of which gauge?`,
    options: [`Narrow gauge`, `Broad gauge`, `Standard gauge`, `Dual gauge`], answer: 0,
    explanation: `The Kalka–Shimla Railway is a 762 mm narrow-gauge line and a UNESCO World Heritage mountain railway.`,
  },
  {
    id: 6, section: 'ga', text: `Article 32 of the Indian Constitution guarantees the Right to ______.`,
    options: [`Equality before law`, `Constitutional Remedies`, `Freedom of speech`, `Education`], answer: 1,
    explanation: `Article 32 allows moving the Supreme Court to enforce fundamental rights.`,
  },
  {
    id: 7, section: 'ga', text: `The headquarters of the Reserve Bank of India is situated in which city?`,
    options: [`New Delhi`, `Kolkata`, `Chennai`, `Mumbai`], answer: 3,
    explanation: `The RBI, established in 1935, has its central office in Mumbai.`,
  },
  {
    id: 8, section: 'ga', text: `Which train holds the record for the longest route by distance in India?`,
    options: [`Kashmir Mail`, `Vivek Express`, `Rajdhani Express`, `Arunachal Express`], answer: 1,
    explanation: `The Vivek Express (Dibrugarh – Kanyakumari) runs over 4,200 km.`,
  },
  {
    id: 9, section: 'ga', text: `Which state is the largest producer of coffee in India?`,
    options: [`Kerala`, `Tamil Nadu`, `Karnataka`, `Andhra Pradesh`], answer: 2,
    explanation: `Karnataka produces roughly 70% of India's coffee, mainly in Coorg, Chikmagalur and Hassan.`,
  },
  {
    id: 10, section: 'ga', text: `The National Education Policy 2020 replaced which earlier policy?`,
    options: [`NPE 1968`, `NPE 1986`, `Education Policy 1992`, `RTE Act 2009`], answer: 1,
    explanation: `NEP 2020 replaced the National Policy on Education, 1986 (as modified in 1992).`,
  },
  {
    id: 11, section: 'ga', text: `When did the Constitution of India come into force?`,
    options: [`26 November 1949`, `26 January 1950`, `15 August 1947`, `26 January 1949`], answer: 1,
    explanation: `Adopted on 26 November 1949, the Constitution came into force on 26 January 1950.`,
  },
  {
    id: 12, section: 'ga', text: `Who is known as the "Father of the Indian Constitution"?`,
    options: [`Jawaharlal Nehru`, `Sardar Patel`, `Dr. B. R. Ambedkar`, `Mahatma Gandhi`], answer: 2,
    explanation: `Dr. B. R. Ambedkar chaired the drafting committee and is the chief architect of the Constitution.`,
  },
  {
    id: 13, section: 'ga', text: `Equality before law is guaranteed under which Article?`,
    options: [`Article 14`, `Article 19`, `Article 21`, `Article 32`], answer: 0,
    explanation: `Article 14 guarantees equality before law and equal protection of the laws.`,
  },
  {
    id: 14, section: 'ga', text: `Which amendment added "socialist" and "secular" to the Preamble?`,
    options: [`24th Amendment`, `42nd Amendment`, `44th Amendment`, `73rd Amendment`], answer: 1,
    explanation: `The 42nd Amendment Act, 1976 added "socialist", "secular" and "integrity" to the Preamble.`,
  },
  {
    id: 15, section: 'ga', text: `The book "The Discovery of India" was written by ______.`,
    options: [`Jawaharlal Nehru`, `Rabindranath Tagore`, `Amartya Sen`, `Sardar Patel`], answer: 0,
    explanation: `Nehru wrote it while imprisoned in Ahmednagar fort during the Quit India Movement.`,
  },
  {
    id: 16, section: 'ga', text: `The headquarters of Northern Railway is located at which city?`,
    options: [`Lucknow`, `New Delhi`, `Jaipur`, `Chandigarh`], answer: 1,
    explanation: `Northern Railway is headquartered at New Delhi.`,
  },
  {
    id: 17, section: 'ga', text: `The headquarters of South Central Railway is located at which city?`,
    options: [`Chennai`, `Secunderabad`, `Bengaluru`, `Mumbai`], answer: 1,
    explanation: `South Central Railway is headquartered at Secunderabad, Telangana.`,
  },
  {
    id: 18, section: 'ga', text: `Which is the largest Indian state by area?`,
    options: [`Madhya Pradesh`, `Rajasthan`, `Maharashtra`, `Uttar Pradesh`], answer: 1,
    explanation: `Rajasthan is the largest state by area, followed by Madhya Pradesh.`,
  },
  {
    id: 19, section: 'ga', text: `Which is the smallest Indian state by area?`,
    options: [`Goa`, `Sikkim`, `Tripura`, `Nagaland`], answer: 0,
    explanation: `Goa is the smallest state by area; Sikkim is the smallest by population.`,
  },
  {
    id: 20, section: 'ga', text: `Which is the longest river flowing entirely within India?`,
    options: [`Ganga`, `Godavari`, `Krishna`, `Narmada`], answer: 1,
    explanation: `The Godavari (about 1,465 km) is the longest river entirely within India.`,
  },
  {
    id: 21, section: 'ga', text: `Which is the highest mountain peak located entirely in India?`,
    options: [`Mount Everest`, `Kangchenjunga`, `Nanda Devi`, `K2`], answer: 1,
    explanation: `Kangchenjunga (8,586 m) is India's highest peak; Everest and K2 lie outside India.`,
  },
  {
    id: 22, section: 'ga', text: `The Dandi March of 1930 began which movement?`,
    options: [`Non-Cooperation Movement`, `Civil Disobedience Movement`, `Quit India Movement`, `Swadeshi Movement`], answer: 1,
    explanation: `Gandhiji's Dandi March (Salt Satyagraha) launched the Civil Disobedience Movement.`,
  },
  {
    id: 23, section: 'ga', text: `Which Indian state is the largest producer of tea?`,
    options: [`West Bengal`, `Assam`, `Tamil Nadu`, `Kerala`], answer: 1,
    explanation: `Assam is India's largest tea-producing state, followed by West Bengal.`,
  },
  {
    id: 24, section: 'ga', text: `What is the national fruit of India?`,
    options: [`Banana`, `Mango`, `Apple`, `Jackfruit`], answer: 1,
    explanation: `The mango is the national fruit of India.`,
  },
  {
    id: 25, section: 'ga', text: `Where is the headquarters of the World Health Organization?`,
    options: [`New York`, `Geneva`, `Paris`, `Vienna`], answer: 1,
    explanation: `The WHO is headquartered in Geneva, Switzerland.`,
  },
  {
    id: 26, section: 'ga', text: `Where is the headquarters of UNESCO?`,
    options: [`Geneva`, `Paris`, `London`, `Rome`], answer: 1,
    explanation: `UNESCO is headquartered in Paris, France.`,
  },
  {
    id: 27, section: 'ga', text: `The first railway line in South India (1856) opened between which places?`,
    options: [`Madras and Arcot`, `Madras and Mysore`, `Bangalore and Mysore`, `Hyderabad and Secunderabad`], answer: 0,
    explanation: `The Madras Railway Company opened the Madras–Arcot line in 1856.`,
  },
  {
    id: 28, section: 'ga', text: `Fundamental Rights are enumerated in which Part of the Constitution?`,
    options: [`Part II`, `Part III`, `Part IV`, `Part IVA`], answer: 1,
    explanation: `Part III (Articles 12–35) contains the Fundamental Rights.`,
  },
  {
    id: 29, section: 'ga', text: `The idea of Directive Principles was borrowed from the constitution of which country?`,
    options: [`United States`, `Ireland`, `Canada`, `Australia`], answer: 1,
    explanation: `The Directive Principles in Part IV were inspired by the Constitution of Ireland (1937).`,
  },
  {
    id: 30, section: 'ga', text: `Which fundamental duty was added by the 86th Amendment, 2002?`,
    options: [`Protecting national heritage`, `Providing education to children aged 6–14`, `Avoiding untouchability`, `Safeguarding public property`], answer: 1,
    explanation: `The 86th Amendment inserted Article 21A and the corresponding fundamental duty.`,
  },
  {
    id: 31, section: 'ga', text: `What is the national animal of India?`,
    options: [`Lion`, `Tiger`, `Elephant`, `Peacock`], answer: 1,
    explanation: `The Bengal tiger is the national animal of India; the peacock is the national bird.`,
  },
  {
    id: 32, section: 'ga', text: `What is the national bird of India?`,
    options: [`Eagle`, `Peacock`, `Owl`, `Parrot`], answer: 1,
    explanation: `The Indian peafowl (peacock) was declared the national bird in 1963.`,
  },
  {
    id: 33, section: 'ga', text: `What is the national flower of India?`,
    options: [`Rose`, `Lotus`, `Jasmine`, `Marigold`], answer: 1,
    explanation: `The lotus (Nelumbo nucifera) is the national flower of India.`,
  },
  {
    id: 34, section: 'ga', text: `When is Independence Day celebrated in India?`,
    options: [`15 August 1947`, `26 January 1950`, `2 October 1947`, `1 January 1950`], answer: 0,
    explanation: `India became independent on 15 August 1947; Republic Day is 26 January 1950.`,
  },
  {
    id: 35, section: 'ga', text: `Which Article guarantees the Right to Life and Personal Liberty?`,
    options: [`Article 19`, `Article 21`, `Article 32`, `Article 44`], answer: 1,
    explanation: `Article 21 states that no person shall be deprived of life or personal liberty except by procedure established by law.`,
  },
  {
    id: 36, section: 'ga', text: `Panchayati Raj institutions were constitutionalised by which amendment?`,
    options: [`42nd Amendment`, `73rd Amendment`, `74th Amendment`, `86th Amendment`], answer: 1,
    explanation: `The 73rd Amendment (1992) added Part IX and the Eleventh Schedule for Panchayats; the 74th is for municipalities.`,
  },
  {
    id: 37, section: 'ga', text: `What is the official language of the Union of India?`,
    options: [`Hindi`, `English`, `Tamil`, `Sanskrit`], answer: 0,
    explanation: `Hindi in Devanagari script is the official language of the Union, with English continuing as an associate official language.`,
  },
  {
    id: 38, section: 'ga', text: `Which is the largest desert in India?`,
    options: [`Thar Desert`, `Kutch Desert`, `Rann of Kutch`, `Atacama Desert`], answer: 0,
    explanation: `The Thar (Great Indian) Desert in Rajasthan is the largest desert in India.`,
  },
  {
    id: 39, section: 'ga', text: `The Gateway of India is located in which city?`,
    options: [`Chennai`, `Mumbai`, `Kolkata`, `Visakhapatnam`], answer: 1,
    explanation: `The Gateway of India is a monument in Mumbai, built to commemorate the visit of King George V in 1911.`,
  },
  {
    id: 40, section: 'ga', text: `Who was the first Prime Minister of independent India?`,
    options: [`Jawaharlal Nehru`, `Sardar Patel`, `Mahatma Gandhi`, `Subhas Chandra Bose`], answer: 0,
    explanation: `Jawaharlal Nehru became the first Prime Minister of India on 15 August 1947.`,
  },
]

// Reuse relevant questions from the Station Master bank, renumbered for this exam.
const REASONING_SOURCE_IDS = [61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100]
const MATHS_SOURCE_IDS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 58]

const reused = (sourceIds, section, startId) =>
  sourceIds.map((sid, index) => {
    const q = SM_QUESTIONS.find((item) => item.id === sid)
    return { ...q, id: startId + index, section }
  })

export const QUESTIONS = [
  ...GA_QUESTIONS,
  ...reused(REASONING_SOURCE_IDS, 'reasoning', 41),
  ...reused(MATHS_SOURCE_IDS, 'maths', 71),
]
