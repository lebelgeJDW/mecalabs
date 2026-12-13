import { boxerModel } from '../boxer/model.js'
import { catalog } from './catalog.js'
import { accessories } from './accessories.js'
export default boxerModel(catalog, accessories(catalog))
