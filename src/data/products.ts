// PLACEHOLDER DATA: every product, price and ingredient below is synthetic
// sample content for layout. Replace with real product data; the page reads
// everything from this file.
//
// Shop links stay on this page: they point at the shop section at the foot of
// the page (#shop) and each product's strip in it (#shop-<slug>). Swap these
// for real store URLs once a shop exists.

import creamPool from '../assets/stock/cream-pool.jpg'
import gelSwirls from '../assets/stock/gel-swirls.jpg'
import smearBeige from '../assets/stock/smear-beige.jpg'
import smearWhite from '../assets/stock/smear-white.jpg'
import swatchesLeaves from '../assets/stock/swatches-leaves.jpg'
import threeSwatches from '../assets/stock/three-swatches.jpg'
import apricotPhoto from '../assets/products/cutouts/apricot-butter.png'
import figPhoto from '../assets/products/cutouts/fig-velvet.png'
import glacierPhoto from '../assets/products/cutouts/glacier-milk.png'
import kelpPhoto from '../assets/products/cutouts/kelp-water.png'
import midnightPhoto from '../assets/products/cutouts/midnight-oat.png'
import rosePhoto from '../assets/products/cutouts/rose-clay.png'

export const brand = {
  name: 'Dabbleskin',
  shopUrl: '#shop',
}

export type PackShape = 'pump' | 'airless' | 'jar' | 'tube'

export type Need = 'dry' | 'oily' | 'face' | 'body' | 'hands' | 'night'

export type Product = {
  slug: string
  code: string
  name: string
  kind: string
  color: string
  /** Text colour that passes contrast on `color`. */
  on: 'light' | 'dark'
  pack: PackShape
  size: string
  price: string
  skin: string
  finish: string
  /** 1 = lightest texture, 6 = richest. */
  richness: number
  ingredients: string
  line: string
  needs: Need[]
  texture: string
  /** Background-free product photo. Without one, a drawn placeholder pack is shown. */
  photo?: string
  shopUrl: string
}

export const products: Product[] = [
  {
    slug: 'kelp-water',
    code: 'DD-01',
    name: 'Kelp Water',
    kind: 'Gel moisturizer',
    color: '#2F6B5A',
    on: 'light',
    pack: 'airless',
    size: '50 ml',
    price: '$32',
    skin: 'Oily & combination',
    finish: 'Gel',
    richness: 1,
    ingredients: 'Sea kelp, niacinamide, aloe',
    line: 'A water-light gel that cools on contact and leaves no film, made for skin that shines by noon.',
    needs: ['oily', 'face'],
    texture: swatchesLeaves,
    photo: kelpPhoto,
    shopUrl: '#shop-kelp-water',
  },
  {
    slug: 'glacier-milk',
    code: 'DD-02',
    name: 'Glacier Milk',
    kind: 'Daily face lotion',
    color: '#9CC9E3',
    on: 'dark',
    pack: 'pump',
    size: '75 ml',
    price: '$26',
    skin: 'All skin types',
    finish: 'Fluid',
    richness: 2,
    ingredients: 'Glacial water, squalane, panthenol',
    line: 'A thin, milky lotion for every morning. One pump covers the face and sits well under makeup.',
    needs: ['face', 'oily'],
    texture: smearWhite,
    photo: glacierPhoto,
    shopUrl: '#shop-glacier-milk',
  },
  {
    slug: 'fig-velvet',
    code: 'DD-03',
    name: 'Fig Velvet',
    kind: 'Body lotion',
    color: '#5B2A4A',
    on: 'light',
    pack: 'pump',
    size: '250 ml',
    price: '$24',
    skin: 'Normal to dry',
    finish: 'Satin',
    richness: 3,
    ingredients: 'Fig extract, shea butter, glycerin',
    line: 'A silky body lotion that sinks in fast, so you can get dressed straight after the shower.',
    needs: ['dry', 'body'],
    texture: smearBeige,
    photo: figPhoto,
    shopUrl: '#shop-fig-velvet',
  },
  {
    slug: 'rose-clay',
    code: 'DD-04',
    name: 'Rose Clay',
    kind: 'Hand cream',
    color: '#D98C8C',
    on: 'dark',
    pack: 'tube',
    size: '75 ml',
    price: '$14',
    skin: 'Hands & cuticles',
    finish: 'Soft-matte',
    richness: 4,
    ingredients: 'Rose clay, cocoa butter, vitamin E',
    line: 'A pocket tube for dry knuckles. It dries to a soft-matte finish, so phones and pages stay clean.',
    needs: ['hands', 'dry'],
    texture: threeSwatches,
    photo: rosePhoto,
    shopUrl: '#shop-rose-clay',
  },
  {
    slug: 'apricot-butter',
    code: 'DD-05',
    name: 'Apricot Butter',
    kind: 'Body cream',
    color: '#F2994A',
    on: 'dark',
    pack: 'jar',
    size: '200 ml',
    price: '$28',
    skin: 'Very dry',
    finish: 'Rich',
    richness: 5,
    ingredients: 'Apricot kernel oil, mango butter, oat',
    line: 'A thick whipped butter for elbows, shins and winter skin, which melts once you warm it in your palms.',
    needs: ['dry', 'body'],
    texture: gelSwirls,
    photo: apricotPhoto,
    shopUrl: '#shop-apricot-butter',
  },
  {
    slug: 'midnight-oat',
    code: 'DD-06',
    name: 'Midnight Oat',
    kind: 'Night cream',
    color: '#34306B',
    on: 'light',
    pack: 'jar',
    size: '50 ml',
    price: '$36',
    skin: 'Dry & sensitive',
    finish: 'Cushion',
    richness: 6,
    ingredients: 'Colloidal oat, ceramides, peptides',
    line: 'A cushiony overnight cream that rebuilds what the day stripped away, while you sleep.',
    needs: ['night', 'face', 'dry'],
    texture: creamPool,
    photo: midnightPhoto,
    shopUrl: '#shop-midnight-oat',
  },
]

export const needs: { id: Need | 'all'; label: string }[] = [
  { id: 'all', label: 'Show all' },
  { id: 'dry', label: 'Dry skin' },
  { id: 'oily', label: 'Oily skin' },
  { id: 'face', label: 'Face' },
  { id: 'body', label: 'Body' },
  { id: 'hands', label: 'Hands' },
  { id: 'night', label: 'Overnight' },
]
